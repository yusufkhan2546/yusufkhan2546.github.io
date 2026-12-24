import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { privateDir, available } from "./salesforce.mjs";

export function storage(dir = privateDir) {
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(join(dir, "requests.sqlite"));
  db.exec(
    "CREATE TABLE IF NOT EXISTS requests (id TEXT PRIMARY KEY, kind TEXT, status TEXT, start TEXT, created TEXT, details TEXT); CREATE UNIQUE INDEX IF NOT EXISTS reserved ON requests(start) WHERE status IN ('processing','confirmed','review') AND kind='schedule'; CREATE TABLE IF NOT EXISTS leads (id TEXT PRIMARY KEY, status TEXT, created TEXT, details TEXT);",
  );
  return db;
}

export async function submit(db, api, request) {
  const { kind, id, start } = request;
  const prior = db.prepare("SELECT * FROM requests WHERE id=?").get(id);
  if (prior) {
    if (prior.details !== JSON.stringify(request))
      throw new Error("Duplicate reference");
    return prior.status;
  }
  if (kind === "schedule" && !(await available(api)).includes(start))
    return "unavailable";
  const status = api ? "processing" : "pending";
  const row = db
    .prepare("INSERT OR IGNORE INTO requests VALUES(?,?,?,?,?,?)")
    .run(
      id,
      kind,
      status,
      start || null,
      new Date().toISOString(),
      JSON.stringify(request),
    );
  if (!row.changes) return "unavailable";
  if (!api) return status;
  let final = "review";
  try {
    if (kind === "callback") {
      if (api.callback) await api.callback(request);
      else await api.email(request);
      final = "sent";
    } else {
      await api.book(request);
      final = "confirmed";
    }
  } catch (err) {
    console.error("Salesforce request error:", err?.message || err);
    /* A timeout can occur after creation in Salesforce. Keep for reconciliation. */
  }
  db.prepare("UPDATE requests SET status=? WHERE id=?").run(final, id);
  return final;
}

export async function saveLead(db, lead, api = null) {
  const prior = db.prepare("SELECT * FROM leads WHERE id=?").get(lead.id);
  if (prior) return prior.status;
  let status = "pending";
  if (api?.lead) {
    try {
      await api.lead(lead);
      status = "synced";
    } catch (err) {
      console.error("Salesforce lead error:", err?.message || err);
      status = "review";
    }
  }
  db.prepare("INSERT INTO leads VALUES(?,?,?,?)").run(
    lead.id,
    status,
    new Date().toISOString(),
    JSON.stringify(lead),
  );
  return status;
}
