import express from "express";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
import { fileURLToPath, pathToFileURL } from "node:url";
import { join } from "node:path";
import { settings, salesforce, available } from "./salesforce.mjs";
import { submit, saveLead, storage } from "./store.mjs";
import { load, reply } from "./agent.mjs";
const root = fileURLToPath(new URL("../", import.meta.url));
const text = z.string().trim().min(1).max(500);
const chat = z.object({
  message: text,
  language: z.string().trim().max(30).optional(),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        text: z.string().max(700),
      }),
    )
    .max(6)
    .default([]),
});
const leadSchema = z
  .object({
    id: z.uuid(),
    name: z
      .string()
      .trim()
      .min(2)
      .max(80)
      .regex(/^[^\r\n<>]+$/),
    email: z.email().max(200),
    company: z.string().trim().max(100).default(""),
    interest: z.string().trim().max(100).default("Consulting"),
    budget: z.string().trim().max(60).default(""),
    note: z.string().trim().max(500).default(""),
    confirmed: z.literal(true),
  })
  .strict();
const base = {
  id: z.uuid(),
  name: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[^\r\n<>]+$/),
  note: z.string().trim().max(500).default(""),
  confirmed: z.literal(true),
  live: z.boolean(),
};
const request = z.discriminatedUnion("kind", [
  z
    .object({
      ...base,
      kind: z.literal("callback"),
      phone: z
        .string()
        .trim()
        .max(25)
        .regex(/^\+?[\d ()-]+$/)
        .refine((x) => /^\d{7,15}$/.test(x.replace(/\D/g, ""))),
      preferred: text.max(100),
    })
    .strict(),
  z
    .object({
      ...base,
      kind: z.literal("schedule"),
      email: z.email().max(200),
      start: z.iso.datetime(),
    })
    .strict(),
]);
export function appFor({
  db = storage(),
  provider = () => salesforce(settings()),
  agent = reply,
} = {}) {
  const app = express();
  app.disable("x-powered-by");
  if (process.env.TRUST_PROXY === "1") app.set("trust proxy", 1);
  app.use(
    "/api",
    (req, res, next) => {
      res.set("Cache-Control", "no-store");
      if (
        req.get("sec-fetch-site") === "cross-site" ||
        (req.method === "POST" && !req.is("application/json"))
      )
        return res.sendStatus(403);
      next();
    },
    rateLimit({ windowMs: 60000, limit: 30 }),
    express.json({ limit: "12kb" }),
  );
  app.post("/api/chat", async (req, res) => {
    const parsed = chat.safeParse(req.body);
    if (!parsed.success)
      return res
        .status(400)
        .json({ error: "Please enter up to 500 characters." });
    const { message, history, language } = parsed.data;
    const result = await agent(message, history, language);
    res.json(result);
  });
  let ghCache = { at: 0, data: null };
  app.get("/api/github", async (req, res) => {
    if (ghCache.data && Date.now() - ghCache.at < 900000) {
      return res.json(ghCache.data);
    }
    try {
      const headers = {
        Accept: "application/vnd.github+json",
        "User-Agent": "yusuf-portfolio-site",
      };
      const [userRes, repoRes] = await Promise.all([
        fetch("https://api.github.com/users/yusufkhan2546", {
          headers,
          signal: AbortSignal.timeout(6000),
        }),
        fetch(
          "https://api.github.com/users/yusufkhan2546/repos?sort=updated&per_page=6",
          { headers, signal: AbortSignal.timeout(6000) },
        ),
      ]);
      if (!userRes.ok || !repoRes.ok) throw Error("GitHub unavailable");
      const user = await userRes.json();
      const repos = await repoRes.json();
      const payload = {
        live: true,
        profile: {
          login: user.login,
          public_repos: user.public_repos,
          followers: user.followers,
          html_url: user.html_url,
          updated_at: user.updated_at,
        },
        repos: Array.isArray(repos)
          ? repos
              .filter((r) => !r.fork)
              .slice(0, 6)
              .map((r) => ({
                name: r.name,
                description: r.description || "",
                language: r.language || "Code",
                stars: r.stargazers_count || 0,
                updated_at: r.updated_at,
                html_url: r.html_url,
              }))
          : [],
      };
      ghCache = { at: Date.now(), data: payload };
      res.json(payload);
    } catch {
      res.json({ live: false, repos: [], profile: null });
    }
  });
  let instagramCache = { at: 0, data: null };
  app.get("/api/instagram", async (req, res) => {
    const token = process.env.INSTAGRAM_ACCESS_TOKEN;
    if (!token) return res.json({ live: false, posts: [], status: "not_configured" });
    if (instagramCache.data && Date.now() - instagramCache.at < 900000)
      return res.json(instagramCache.data);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const accounts = await fetch(
        "https://graph.facebook.com/v27.0/me/assigned_instagram_accounts?fields=id,username",
        { headers, signal: AbortSignal.timeout(7000) },
      );
      if (!accounts.ok) throw Error("account_access");
      const accountList = await accounts.json();
      const account = accountList.data?.find(
        (item) => item.username?.toLowerCase() === "yusufkhan_patanmayana",
      );
      if (!account?.id) throw Error("account_not_assigned");
      const url = new URL(`https://graph.facebook.com/v27.0/${encodeURIComponent(account.id)}/media`);
      url.searchParams.set("fields", "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp");
      url.searchParams.set("limit", "9");
      const response = await fetch(url, {
        headers,
        signal: AbortSignal.timeout(7000),
      });
      if (!response.ok) throw Error("media_access");
      const result = await response.json();
      const posts = Array.isArray(result.data)
        ? result.data
            .filter((item) => /^https:\/\/(www\.)?instagram\.com\//.test(item.permalink || ""))
            .map((item) => ({
              id: String(item.id),
              caption: String(item.caption || "").slice(0, 300),
              image: item.media_type === "VIDEO" ? item.thumbnail_url : item.media_url,
              permalink: item.permalink,
              timestamp: item.timestamp,
            }))
            .filter((item) => /^https:\/\//.test(item.image || ""))
        : [];
      const payload = { live: true, posts, updatedAt: new Date().toISOString() };
      instagramCache = { at: Date.now(), data: payload };
      res.json(payload);
    } catch (error) {
      const status = ["account_access", "account_not_assigned", "media_access"].includes(error.message)
        ? error.message
        : "temporarily_unavailable";
      res.json({ live: false, posts: [], status, updatedAt: instagramCache.data?.updatedAt || null });
    }
  });
  app.post(
    "/api/leads",
    rateLimit({ windowMs: 900000, limit: 10 }),
    async (req, res) => {
      const parsed = leadSchema.safeParse(req.body);
      if (!parsed.success)
        return res
          .status(400)
          .json({ error: "Please check name, email, and project details." });
      const api = provider();
      const status = await saveLead(db, parsed.data, api);
      res.json({
        status,
        live: !!api,
        integration: "salesforce",
        id: parsed.data.id,
      });
    },
  );
  app.get("/api/options/:kind", async (req, res) => {
    const api = provider();
    const slots = req.params.kind === "schedule" ? await available(api) : [];
    res.json({ live: !!api, integration: "salesforce", slots });
  });
  app.post(
    "/api/requests",
    rateLimit({ windowMs: 900000, limit: 8 }),
    async (req, res) => {
      const parsed = request.safeParse(req.body);
      if (!parsed.success)
        return res
          .status(400)
          .json({
            error: "Check the name, contact details and preferred time.",
          });
      const api = provider();
      if (!!api !== parsed.data.live)
        return res
          .status(409)
          .json({
            error:
              "Connection changed. Reopen the form to review your request.",
          });
      const status = await submit(db, api, parsed.data);
      if (status === "unavailable")
        return res
          .status(409)
          .json({
            error: "That time is no longer available. Please select another.",
          });
      res.json({ status, id: parsed.data.id });
    },
  );
  app.use("/api", (err, req, res, next) => {
    res
      .status(503)
      .json({
        error:
          "I couldn’t complete that step. Please retry or contact Yusuf directly.",
      });
  });
  for (const folder of [
    "book",
    "src",
    "beyond",
    "design",
    "concepts",
    "trail",
    "cosmos",
  ])
    app.use(
      "/" + folder,
      express.static(join(root, folder), { dotfiles: "deny" }),
    );
  for (const file of [
    "index",
    "connect",
    "designs",
    "clay",
    "trail",
    "space",
    "explore",
    "index1",
    "timeline-demo",
  ])
    app.get("/" + file + ".html", (req, res) =>
      res.sendFile(join(root, file + ".html")),
    );
  app.get("/connect", (req, res) => res.sendFile(join(root, "connect.html")));
  app.get("/privacy", (req, res) => res.sendFile(join(root, "privacy.html")));
  app.get("/data-deletion", (req, res) => res.sendFile(join(root, "data-deletion.html")));
  app.get("/healthz", (req, res) => {
    res.json({
      ok: true,
      integration: "salesforce",
      salesforceConnected: !!provider(),
    });
  });
  app.get("/", (req, res) => res.sendFile(join(root, "index.html")));
  return app;
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.umask(0o077);
  const port = Number(process.env.PORT || 8080);
  appFor().listen(port, process.env.HOST || "127.0.0.1", () =>
    console.log("Portfolio listening on port " + port),
  );
  load()
    .then((mode) =>
      console.log(
        mode === "gemini"
          ? "Assistant ready (Gemini API)"
          : "Assistant model ready (local Qwen3)",
      ),
    )
    .catch((e) => console.error(e.message));
}
