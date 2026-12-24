import { createServer } from "node:http";
import { randomBytes } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { privateDir, google, available } from "./google.mjs";
const input = process.argv[2];
if (!input) {
  console.error("Provide the path to a Google Desktop OAuth client JSON file.");
  process.exit(1);
}
const { installed } = JSON.parse(readFileSync(input, "utf8"));
if (!installed?.client_id || !installed.client_secret)
  throw Error("Expected a Desktop app OAuth client");
const { client_id, client_secret } = installed;
const state = randomBytes(32).toString("hex");
const scope = ["calendar.freebusy", "calendar.events.owned", "gmail.send"]
  .map((x) => "https://www.googleapis.com/auth/" + x)
  .join(" ");
let redirect_uri;
const server = createServer(async (req, res) => {
  const p = new URL(req.url, redirect_uri).searchParams;
  if (p.get("state") !== state || !p.get("code")) {
    res.writeHead(400);
    res.end("Authorization not completed.");
    return;
  }
  try {
    const response = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      body: new URLSearchParams({
        client_id,
        client_secret,
        redirect_uri,
        code: p.get("code"),
        grant_type: "authorization_code",
      }),
    });
    const { refresh_token, scope: granted } = await response.json();
    if (
      !refresh_token ||
      !scope.split(" ").every((s) => granted?.split(" ").includes(s))
    )
      throw Error();
    const config = { client_id, client_secret, refresh_token };
    await available(google(config));
    mkdirSync(privateDir, { recursive: true, mode: 0o700 });
    writeFileSync(join(privateDir, "google.json"), JSON.stringify(config), {
      mode: 0o600,
    });
    res.end("Google connected. You can close this tab.");
    console.log(
      "Calendar availability verified. Gmail send permission granted. No messages sent.",
    );
  } catch {
    res.writeHead(400);
    res.end("Check Calendar and Gmail API access and consent, then retry.");
    process.exitCode = 1;
  }
  server.close();
});
server.listen(0, "127.0.0.1", () => {
  redirect_uri = "http://127.0.0.1:" + server.address().port + "/";
  console.log(
    "Open this URL with the Google account that owns the calendar:\nhttps://accounts.google.com/o/oauth2/v2/auth?" +
      new URLSearchParams({
        client_id,
        redirect_uri,
        scope,
        state,
        response_type: "code",
        prompt: "consent",
        access_type: "offline",
      }),
  );
});
setTimeout(() => server.close(), 600000).unref();
