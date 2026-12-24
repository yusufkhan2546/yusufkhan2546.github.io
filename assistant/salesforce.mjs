import { homedir } from "node:os";
import { join } from "node:path";
import { readFileSync, existsSync } from "node:fs";
import { DateTime } from "luxon";

export const privateDir =
  process.env.PORTFOLIO_DATA || join(homedir(), ".yusuf-portfolio");
export const zone = "Asia/Kolkata";
export const calendarHours = { days: [1, 2, 3, 4, 5], from: 18, to: 21 };

const configFile = join(privateDir, "salesforce.json");
const DEFAULT_API_VERSION = "v62.0";

export function settings() {
  if (
    process.env.SF_ACCESS_TOKEN &&
    process.env.SF_INSTANCE_URL
  ) {
    return {
      instance_url: process.env.SF_INSTANCE_URL,
      access_token: process.env.SF_ACCESS_TOKEN,
      api_version: process.env.SF_API_VERSION || DEFAULT_API_VERSION,
    };
  }
  if (
    process.env.SF_CLIENT_ID &&
    process.env.SF_CLIENT_SECRET &&
    (process.env.SF_REFRESH_TOKEN || process.env.SF_INSTANCE_URL)
  ) {
    return {
      login_url: process.env.SF_LOGIN_URL || "https://login.salesforce.com",
      instance_url: process.env.SF_INSTANCE_URL || "",
      client_id: process.env.SF_CLIENT_ID,
      client_secret: process.env.SF_CLIENT_SECRET,
      refresh_token: process.env.SF_REFRESH_TOKEN || "",
      api_version: process.env.SF_API_VERSION || DEFAULT_API_VERSION,
    };
  }
  if (existsSync(configFile)) {
    return JSON.parse(readFileSync(configFile, "utf8"));
  }
  return null;
}

function splitName(fullName) {
  const parts = String(fullName || "Portfolio Visitor")
    .trim()
    .split(/\s+/);
  if (parts.length === 1) return { firstName: "", lastName: parts[0].slice(0, 80) };
  return {
    firstName: parts.slice(0, -1).join(" ").slice(0, 40),
    lastName: parts.at(-1).slice(0, 80),
  };
}

function escapeSoqlString(value) {
  return String(value || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

function normalizeIsoForSoql(iso) {
  // Salesforce SOQL expects UTC ISO timestamp without milliseconds or with .000Z
  return DateTime.fromISO(iso).toUTC().toFormat("yyyy-MM-dd'T'HH:mm:ss'Z'");
}

export function salesforce(config) {
  if (!config) return null;

  let accessToken = config.access_token || "";
  let instanceUrl = (config.instance_url || "").replace(/\/+$/, "");
  let expiresAt = config.access_token ? Date.now() + 3600 * 1000 : 0;
  const apiVersion = config.api_version || DEFAULT_API_VERSION;

  async function ensureAuth() {
    if (accessToken && instanceUrl && Date.now() < expiresAt) return;
    if (config.access_token && !config.client_id) {
      accessToken = config.access_token;
      instanceUrl = config.instance_url.replace(/\/+$/, "");
      expiresAt = Date.now() + 300 * 1000;
      return;
    }

    const tokenBase = (
      config.refresh_token
        ? config.login_url || "https://login.salesforce.com"
        : config.instance_url || config.login_url || "https://login.salesforce.com"
    ).replace(/\/+$/, "");

    const body = config.refresh_token
      ? new URLSearchParams({
          grant_type: "refresh_token",
          client_id: config.client_id,
          client_secret: config.client_secret,
          refresh_token: config.refresh_token,
        })
      : new URLSearchParams({
          grant_type: "client_credentials",
          client_id: config.client_id,
          client_secret: config.client_secret,
        });

    const response = await fetch(`${tokenBase}/services/oauth2/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error("Salesforce authorization unavailable");
    const data = await response.json();
    if (!data.access_token || !data.instance_url) {
      throw new Error("Incomplete Salesforce token response");
    }
    accessToken = data.access_token;
    instanceUrl = data.instance_url.replace(/\/+$/, "");
    // Refresh proactively every 50 minutes (or respect issued window)
    expiresAt = Date.now() + 50 * 60 * 1000;
  }

  async function request(path, init = {}) {
    await ensureAuth();
    const res = await fetch(`${instanceUrl}/services/data/${apiVersion}${path}`, {
      ...init,
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        ...(init.headers || {}),
      },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      let detail = "";
      try {
        const errBody = await res.json();
        detail = Array.isArray(errBody)
          ? errBody[0]?.message || errBody[0]?.errorCode || ""
          : errBody?.message || "";
      } catch {
        /* ignore non-JSON body */
      }
      throw new Error(
        `Salesforce request failed (${res.status})${detail ? ": " + detail : ""}`,
      );
    }
    return res.status === 204 ? null : res.json();
  }

  async function query(soql) {
    return request(`/query/?q=${encodeURIComponent(soql)}`);
  }

  async function createRecord(sobject, payload) {
    const data = await request(`/sobjects/${sobject}`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (!data?.success || !data.id) {
      throw new Error(`Unverified Salesforce ${sobject} creation`);
    }
    return data.id;
  }

  async function findOrCreateLead({ name, email, company, note, source = "Portfolio Website" }) {
    if (!email) return null;
    try {
      const existing = await query(
        `SELECT Id FROM Lead WHERE Email = '${escapeSoqlString(email)}' AND IsConverted = false ORDER BY CreatedDate DESC LIMIT 1`,
      );
      if (existing?.records?.[0]?.Id) return existing.records[0].Id;
    } catch {
      /* Continue and try creating a new Lead */
    }
    const { firstName, lastName } = splitName(name);
    const payload = {
      LastName: lastName,
      Company: (company || "Portfolio Inquiry").slice(0, 255),
      Email: email,
      LeadSource: source,
      Description: (note || "").slice(0, 32000),
      ...(firstName ? { FirstName: firstName } : {}),
    };
    return createRecord("Lead", payload);
  }

  return {
    async busy(from, to) {
      const soql = [
        "SELECT StartDateTime, EndDateTime, ShowAs",
        "FROM Event",
        `WHERE StartDateTime < ${normalizeIsoForSoql(to)}`,
        `AND EndDateTime > ${normalizeIsoForSoql(from)}`,
        "AND ShowAs != 'Free'",
        "ORDER BY StartDateTime ASC",
        "LIMIT 200",
      ].join(" ");
      const data = await query(soql);
      if (!Array.isArray(data?.records)) {
        throw new Error("No Salesforce calendar data");
      }
      return data.records
        .filter((r) => r.StartDateTime && r.EndDateTime)
        .map((r) => ({ start: r.StartDateTime, end: r.EndDateTime }));
    },

    async book({ id, name, email, start, note }) {
      const end = DateTime.fromISO(start).plus({ minutes: 30 }).toUTC().toISO();
      let whoId = null;
      try {
        whoId = await findOrCreateLead({
          name,
          email,
          note: `Booked consultation via portfolio.\nReference: ${id}\n${note || ""}`.trim(),
          source: "Portfolio Meeting",
        });
      } catch {
        /* Still book the Event even if Lead auto-linking is restricted by profile */
      }

      const description = [
        `Salesforce consultation booked with ${name}`,
        `Email: ${email}`,
        `Reference: ${id}`,
        note ? `Message: ${note}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      return createRecord("Event", {
        Subject: `Salesforce consultation with ${name}`.slice(0, 255),
        StartDateTime: DateTime.fromISO(start).toUTC().toISO(),
        EndDateTime: end,
        DurationInMinutes: 30,
        ShowAs: "Busy",
        IsPrivate: !whoId,
        Description: description,
        ...(whoId ? { WhoId: whoId } : {}),
      });
    },

    async callback({ id, name, phone, preferred, note }) {
      const dueDate = DateTime.now().setZone(zone).toISODate();
      const description = [
        "Portfolio callback request",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Preferred time: ${preferred}`,
        note ? `Message: ${note}` : "",
        `Reference: ${id}`,
      ]
        .filter(Boolean)
        .join("\n");

      return createRecord("Task", {
        Subject: `Callback request: ${name}`.slice(0, 255),
        Status: "Not Started",
        Priority: "High",
        ActivityDate: dueDate,
        Description: description,
      });
    },

    async lead({ id, name, email, company, interest, budget, note }) {
      const details = [
        `Portfolio project inquiry (${interest || "Consulting"})`,
        budget ? `Indicative budget: ${budget}` : "",
        note ? `Project brief: ${note}` : "",
        `Reference: ${id}`,
      ]
        .filter(Boolean)
        .join("\n");
      const { firstName, lastName } = splitName(name);
      return createRecord("Lead", {
        LastName: lastName,
        Company: (company || "Portfolio Inquiry").slice(0, 255),
        Email: email,
        LeadSource: "Portfolio Website",
        Description: details,
        ...(firstName ? { FirstName: firstName } : {}),
      });
    },

    async verify() {
      const [ev, leadDesc, taskDesc] = await Promise.all([
        query("SELECT Id FROM Event LIMIT 1"),
        request("/sobjects/Lead/describe"),
        request("/sobjects/Task/describe"),
      ]);
      return {
        instanceUrl,
        apiVersion,
        eventQueryable: Array.isArray(ev?.records),
        leadCreateable: !!leadDesc?.createable,
        taskCreateable: !!taskDesc?.createable,
      };
    },
  };
}

export function candidates(now = DateTime.now()) {
  const earliest = now.setZone(zone).plus({ hours: 2 });
  const day = now.setZone(zone).startOf("day");
  const slots = [];
  for (let d = 0; d < 15; d++) {
    const date = day.plus({ days: d });
    if (!calendarHours.days.includes(date.weekday)) continue;
    for (let i = calendarHours.from * 2; i < calendarHours.to * 2; i++) {
      const time = date.plus({ minutes: i * 30 });
      if (time >= earliest) slots.push(time.toUTC().toISO());
    }
  }
  return slots;
}

export async function available(api, now) {
  const slots = candidates(now);
  if (!api) return slots;
  const busy = await api.busy(
    slots[0],
    DateTime.fromISO(slots.at(-1)).plus({ minutes: 30 }).toISO(),
  );
  return slots.filter(
    (s) =>
      !busy.some(
        (b) =>
          Date.parse(s) < Date.parse(b.end) &&
          Date.parse(s) + 1800000 > Date.parse(b.start),
      ),
  );
}
