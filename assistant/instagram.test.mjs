import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { appFor } from "./server.mjs";
import { storage } from "./store.mjs";

test("Unified login feed selects Yusuf's assigned Instagram account", async () => {
  const dir = mkdtempSync(join(tmpdir(), "yk-instagram-test-"));
  const previousToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  const realFetch = globalThis.fetch;
  const calls = [];
  process.env.INSTAGRAM_ACCESS_TOKEN = "private-test-token";
  globalThis.fetch = (input, options) => {
    const url = String(input);
    if (url.startsWith("http://127.0.0.1:")) return realFetch(input, options);
    calls.push({ url, authorization: options?.headers?.Authorization });
    if (url.includes("assigned_instagram_accounts"))
      return Promise.resolve(new Response(JSON.stringify({ data: [
        { id: "wrong", username: "another_account" },
        { id: "correct", username: "yusufkhan_patanmayana" },
      ] }), { status: 200 }));
    if (url.includes("/correct/media"))
      return Promise.resolve(new Response(JSON.stringify({ data: [{
        id: "post1", caption: "A new post", media_type: "IMAGE",
        media_url: "https://example.com/photo.jpg",
        permalink: "https://www.instagram.com/p/example/",
        timestamp: "2026-12-24T12:00:00+0000",
      }] }), { status: 200 }));
    throw Error(`Unexpected API call: ${url}`);
  };
  const db = storage(dir);
  const server = appFor({ db, provider: () => null }).listen(0, "127.0.0.1");
  try {
    await new Promise((resolve) => server.once("listening", resolve));
    const response = await realFetch(`http://127.0.0.1:${server.address().port}/api/instagram`);
    const result = await response.json();
    assert.equal(response.status, 200);
    assert.equal(result.live, true);
    assert.equal(result.posts.length, 1);
    assert.equal(result.posts[0].caption, "A new post");
    assert.equal(JSON.stringify(result).includes("private-test-token"), false);
    assert.equal(calls.length, 2);
    assert.ok(calls[1].url.includes("/correct/media"));
    assert.ok(calls.every((call) => call.authorization === "Bearer private-test-token"));
  } finally {
    await new Promise((resolve) => server.close(resolve));
    db.close();
    rmSync(dir, { recursive: true, force: true });
    globalThis.fetch = realFetch;
    if (previousToken === undefined) delete process.env.INSTAGRAM_ACCESS_TOKEN;
    else process.env.INSTAGRAM_ACCESS_TOKEN = previousToken;
  }
});
