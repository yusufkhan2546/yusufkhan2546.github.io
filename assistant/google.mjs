import { homedir } from "node:os";
import { join } from "node:path";
import { readFileSync, existsSync } from "node:fs";
import { DateTime } from "luxon";

export const privateDir =
  process.env.PORTFOLIO_DATA || join(homedir(), ".yusuf-portfolio");
export const zone = "Asia/Kolkata";
export const calendarHours = { days: [1, 2, 3, 4, 5], from: 18, to: 21 };
export const mailbox =
  process.env.CALLBACK_EMAIL ||
  (existsSync(join(privateDir, "callback-email"))
    ? readFileSync(join(privateDir, "callback-email"), "utf8").trim()
    : "yusufkhantrailblazer@gmail.com");
const file = join(privateDir, "google.json");
export function settings() {
  if (process.env.GOOGLE_REFRESH_TOKEN)
    return {
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      refresh_token: process.env.GOOGLE_REFRESH_TOKEN,
    };
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : null;
}
const root = "https://www.googleapis.com/calendar/v3";
export function google(config) {
  if (!config) return null;
  let token,
    expires = 0;
  async function call(url, body) {
    if (Date.now() > expires) {
      const result = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        body: new URLSearchParams({ ...config, grant_type: "refresh_token" }),
        signal: AbortSignal.timeout(10000),
      });
      if (!result.ok) throw new Error("Google authorization unavailable");
      const data = await result.json();
      token = data.access_token;
      expires = Date.now() + (data.expires_in - 120) * 1000;
    }
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error("Google request failed");
    return response.json();
  }
  return {
    async busy(from, to) {
      const data = await call(root + "/freeBusy", {
        timeMin: from,
        timeMax: to,
        items: [{ id: "primary" }],
      });
      const cal = data.calendars?.primary;
      if (!Array.isArray(cal?.busy) || cal.errors?.length)
        throw new Error("No availability data");
      return cal.busy;
    },
    async book({ id, name, email, start, note }) {
      const end = DateTime.fromISO(start).plus({ minutes: 30 }).toISO();
      const event = await call(
        root +
          "/calendars/primary/events?sendUpdates=all&conferenceDataVersion=1",
        {
          id: id.replaceAll("-", ""),
          summary: "Salesforce consultation with " + name,
          description: note,
          start: { dateTime: start, timeZone: zone },
          end: { dateTime: end, timeZone: zone },
          attendees: [{ email }],
          guestsCanInviteOthers: false,
          visibility: "private",
          conferenceData: {
            createRequest: {
              requestId: id,
              conferenceSolutionKey: { type: "hangoutsMeet" },
            },
          },
        },
      );
      if (!event.id || event.status !== "confirmed")
        throw new Error("Unverified booking");
      return event.id;
    },
    async email({ name, phone, note, preferred, id }) {
      if (!/^[^\s<>@]+@[^\s<>@]+$/.test(mailbox))
        throw Error("Invalid owner mailbox");
      const text = [
        "Portfolio callback request",
        "Name: " + name,
        "Phone: " + phone,
        "Preferred time: " + preferred,
        "Message: " + note,
        "Reference: " + id,
      ].join("\r\n");
      const raw = Buffer.from(
        [
          "To: " + mailbox,
          "Subject: New portfolio callback request",
          "MIME-Version: 1.0",
          "Content-Type: text/plain; charset=UTF-8",
          "Content-Transfer-Encoding: base64",
          "",
          Buffer.from(text).toString("base64"),
        ].join("\r\n"),
      ).toString("base64url");
      const sent = await call(
        "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
        { raw },
      );
      if (!sent.id) throw Error("Unverified email");
      return sent.id;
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
