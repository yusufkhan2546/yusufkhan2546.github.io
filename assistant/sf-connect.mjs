import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { privateDir, salesforce, settings, available } from "./salesforce.mjs";

const input = process.argv[2];
let config;

if (input) {
  config = JSON.parse(readFileSync(input, "utf8"));
} else {
  config = settings();
}

if (!config) {
  console.error(
    "Provide a Salesforce credentials JSON file (npm run sf:connect -- ~/Downloads/sf-client.json) or set SF_CLIENT_ID / SF_CLIENT_SECRET / SF_INSTANCE_URL env vars.",
  );
  process.exit(1);
}

try {
  const sf = salesforce(config);
  const info = await sf.verify();
  const slots = await available(sf);

  if (input) {
    mkdirSync(privateDir, { recursive: true, mode: 0o700 });
    writeFileSync(
      join(privateDir, "salesforce.json"),
      JSON.stringify(config, null, 2),
      { mode: 0o600 },
    );
  }

  console.log("Salesforce connection verified!");
  console.log({
    instanceUrl: info.instanceUrl,
    apiVersion: info.apiVersion,
    eventQueryable: info.eventQueryable,
    leadCreateable: info.leadCreateable,
    taskCreateable: info.taskCreateable,
    openSlotsNext15Days: slots.length,
    savedLocally: !!input,
  });
} catch (err) {
  console.error("Salesforce verification failed:", err.message);
  process.exitCode = 1;
}
