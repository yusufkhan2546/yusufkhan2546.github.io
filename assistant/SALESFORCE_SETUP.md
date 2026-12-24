# Salesforce Integration Setup

All portfolio integrations (**Calendar availability, Meeting booking, Callback requests, and Project Inquiry Leads**) now run directly on **Salesforce** instead of Google Calendar and Gmail.

| Feature | Salesforce Object | Behavior |
|---|---|---|
| Availability check | `Event` (SOQL query) | Excludes any `Event` overlapping a slot where `ShowAs != 'Free'` |
| Meeting booking | `Event` (+ auto-linked `Lead`) | Creates a 30-min private `Busy` Event and links/creates a Lead by email |
| Callback request | `Task` | Creates a `High` priority `Not Started` Task with phone, preferred time & reference ID |
| Project inquiry | `Lead` | Creates a `Lead` with `LeadSource = 'Portfolio Website'`, budget & brief |

Until Salesforce credentials are configured, requests are safely saved locally in private SQLite (`~/.yusuf-portfolio/requests.sqlite`) as `pending` — no fake confirmations are ever shown.

## Option A: External Client App (Recommended — Client Credentials Flow)

1. In Salesforce **Setup** → **External Client App Manager** → **New External Client App** (or Connected App).
2. Enable **OAuth Settings**, add scope **Manage user data via APIs (`api`)**, and enable **Client Credentials Flow**.
3. Assign a dedicated minimal-privilege **Integration User** (Run As user) with access to **Event**, **Task**, and **Lead** only.
4. Copy the **Consumer Key** (`client_id`), **Consumer Secret** (`client_secret`), and your **My Domain URL** (`https://your-domain.my.salesforce.com`).

## Save credentials locally

Create a private JSON file outside this repository (e.g. `~/Downloads/sf-client.json`):

```json
{
  "instance_url": "https://your-domain.my.salesforce.com",
  "client_id": "YOUR_CONSUMER_KEY",
  "client_secret": "YOUR_CONSUMER_SECRET",
  "api_version": "v62.0"
}
```

Then verify and store it under `~/.yusuf-portfolio/salesforce.json`:

```sh
npm run sf:connect -- ~/Downloads/sf-client.json
```

The verifier performs read-only checks on `Event`, `Lead`, and `Task` (it does **not** create test records). Your running Node server picks it up automatically on the next request.

## Option B: Hosting Environment Variables

Set these secrets on your Node host (never commit them to Git):

- `SF_INSTANCE_URL` — e.g. `https://your-domain.my.salesforce.com`
- `SF_CLIENT_ID` — Consumer Key
- `SF_CLIENT_SECRET` — Consumer Secret
- *(Optional Refresh Token Flow)* `SF_REFRESH_TOKEN` + `SF_LOGIN_URL` (`https://login.salesforce.com` or `https://test.salesforce.com`)
- *(Optional Static Token for quick tests)* `SF_ACCESS_TOKEN` + `SF_INSTANCE_URL`
- `SF_API_VERSION` — defaults to `v62.0`
- `PORTFOLIO_DATA` — persistent private directory for SQLite fallback/audit logs
- `HOST=0.0.0.0` — required on cloud/container hosts
- `TRUST_PROXY=1` — set when running behind HTTPS reverse proxies so rate limiting uses real visitor IPs

## Optional: Gemini API for AI Assistant

Instead of loading the 1.83 GB local `Qwen3-1.7B` model, set a server-side Gemini API key (never put it in frontend files or GitHub Pages):

- Env var (recommended on hosting): `GEMINI_API_KEY` (and optional `GEMINI_MODEL`, default `gemini-3.5-flash-lite`)
- Or local private file `~/.yusuf-portfolio/gemini.json` (`0600` permissions):

```json
{
  "api_key": "YOUR_GEMINI_API_KEY",
  "model": "gemini-3.5-flash-lite"
}
```

When configured, the server automatically skips downloading/loading the local Qwen3 model and uses Gemini with the exact same structured JSON schema and scope guardrails.

## Review saved local records

```sh
npm run requests
```

This prints all locally saved `requests` (bookings & callbacks) in a private terminal.
