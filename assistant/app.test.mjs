import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DateTime } from "luxon";
import { appFor } from "./server.mjs";
import { storage } from "./store.mjs";
import { intent, inScope, reply } from "./agent.mjs";
import { candidates, available, zone } from "./salesforce.mjs";

test("Offers 30 minute weekday evening times in India, excludes busy Salesforce Events and slots less than 2 hours ahead", async () => {
  const now = DateTime.fromISO("2026-12-24T16:45:00+05:30");
  const list = candidates(now);
  assert.equal(list[0], "2026-12-24T13:30:00.000Z");
  for (const s of list) {
    const d = DateTime.fromISO(s).setZone(zone);
    assert.ok(
      d.weekday <= 5 &&
        d.hour >= 18 &&
        d.hour < 21 &&
        [0, 30].includes(d.minute),
    );
  }
  const slots = await available(
    { busy: async () => [{ start: list[0], end: list[2] }] },
    now,
  );
  assert.equal(slots[0], list[2]);
});

test("Intents include booking and callback without treating the book as scheduling", () => {
  assert.equal(intent("can you call me?"), "callback");
  assert.equal(intent("arrange a meeting"), "schedule");
  assert.equal(intent("tell me about the book"), null);
});

test("Salesforce Event booking, Task callback, Lead creation, validation, duplicates, conflicts and offline states", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "yk-sf-test-")),
    db = storage(dir);
  let events = 0,
    tasks = 0,
    leads = 0,
    conflict = false;
  const start = candidates()[0];
  let provider = {
    busy: async () => (conflict ? [{ start, end: candidates()[1] }] : []),
    book: async () => {
      events++;
      return "00U000000000001";
    },
    callback: async () => {
      tasks++;
      return "00T000000000001";
    },
    lead: async () => {
      leads++;
      return "00Q000000000001";
    },
  };
  const http = appFor({ db, provider: () => provider }).listen(0, "127.0.0.1");
  await new Promise((r) => http.once("listening", r));
  t.after(() => {
    http.close();
    db.close();
    rmSync(dir, { recursive: true, force: true });
  });
  const root = "http://127.0.0.1:" + http.address().port;
  const post = async (path, data) =>
    (
      await fetch(root + path, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      })
    ).json();

  const opts = await (await fetch(root + "/api/options/schedule")).json();
  assert.equal(opts.integration, "salesforce");
  assert.equal(opts.live, true);

  const appt = {
    kind: "schedule",
    name: "Test User",
    start,
    email: "test@example.com",
    confirmed: true,
    live: true,
    id: crypto.randomUUID(),
  };
  assert.ok((await post("/api/requests", { ...appt, confirmed: false })).error);
  conflict = true;
  assert.ok((await post("/api/requests", appt)).error);
  assert.equal(events, 0);
  conflict = false;
  assert.equal((await post("/api/requests", appt)).status, "confirmed");
  assert.equal((await post("/api/requests", appt)).status, "confirmed");
  assert.ok((await post("/api/requests", { ...appt, id: crypto.randomUUID() })).error);
  assert.equal(events, 1);

  const cb = {
    kind: "callback",
    id: crypto.randomUUID(),
    name: "Example",
    phone: "+12025550123",
    preferred: "6 pm IST",
    confirmed: true,
    live: true,
  };
  assert.equal((await post("/api/requests", cb)).status, "sent");
  assert.equal(tasks, 1);

  provider.callback = async () => {
    throw Error("Salesforce timeout");
  };
  assert.equal(
    (await post("/api/requests", { ...cb, id: crypto.randomUUID() })).status,
    "review",
  );

  const leadPayload = {
    id: crypto.randomUUID(),
    name: "Alex Morgan",
    email: "alex@example.com",
    company: "Acme Bank",
    interest: "Agentforce AI Development",
    budget: "$5K – $15K",
    note: "Need FSC copilot build",
    confirmed: true,
  };
  const syncedLead = await post("/api/leads", leadPayload);
  assert.equal(syncedLead.status, "synced");
  assert.equal(syncedLead.integration, "salesforce");
  assert.equal(leads, 1);

  provider = null;
  assert.equal(
    (await post("/api/requests", { ...cb, live: false, id: crypto.randomUUID() })).status,
    "pending",
  );
  const offlineLead = await post("/api/leads", {
    ...leadPayload,
    id: crypto.randomUUID(),
  });
  assert.equal(offlineLead.status, "pending");
  assert.equal((await fetch(root + "/assistant/store.mjs")).status, 404);
});

test("Off-topic questions get the same redirect, even after a portfolio question", async () => {
  const history = [{ role: "assistant", text: "Yusuf uses Apex." }];
  const generic = await reply("How to declare a variable in apex\\", history);
  assert.equal(generic.offTopic, true);
  for (const q of [
    "What is Apex?",
    "How do I schedule a batch in Apex?",
    "Tell me a joke",
    "What is the capital of France?",
    "Write a trigger in Salesforce",
    "Explain quantum mechanics",
  ]) {
    assert.deepEqual(await reply(q, history), generic);
  }
  for (const q of [
    "Does Yusuf have experience in Apex?",
    "What did he use for it?",
    "How can I contact Yusuf?",
    "Request a callback",
    "Book a meeting",
  ])
    assert.equal(inScope(q, history), true, q);
});
