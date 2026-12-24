# Portfolio assistant

The assistant runs in Node on the same origin as the portfolio. It needs Node 24 or later and persistent local storage. GitHub Pages by itself only serves static assets. Keep Google credentials, private requests and model weights outside the website and the Git repository.

## Connect Google Calendar and Gmail

1. In [Google Cloud](https://console.cloud.google.com/projectcreate), select or create a project. Enable the [Calendar API](https://console.cloud.google.com/apis/library/calendar-json.googleapis.com) and [Gmail API](https://console.cloud.google.com/apis/library/gmail.googleapis.com).
2. Configure the [OAuth audience](https://console.cloud.google.com/auth/audience). If testing, add the calendar owner as a test user. Create a [Desktop app OAuth client](https://console.cloud.google.com/auth/clients) and download its JSON to Downloads. Keep it private.
3. From the portfolio directory, pass the file path to the local helper. Dragging the file into Terminal after the command inserts its path.

```sh
npm run google:connect -- ~/Downloads/your-client-file.json
```

4. Open the printed Google link and authorize the account that owns the calendar. The helper listens on loopback only. It checks free/busy availability and stores the refresh token under the owner's home directory. It does not send a test email. The running server picks it up on the next request. Reopen any form that was already open. The scopes are calendar.freebusy, calendar.events.owned and gmail.send. The application only uses the primary calendar. Google testing-mode grants may require periodic reconnection.

Callback messages go to the address in the private file `~/.yusuf-portfolio/callback-email`. On another machine set CALLBACK_EMAIL explicitly, otherwise the default is the public portfolio email. Before authorizing Google, appointments and callbacks are saved as pending requests. Review them with `npm run requests` in a private terminal. They are never submitted retroactively. Review pending, processing and review records before contacting anyone or making a booking manually. A Google timeout can leave an action unverified, so check the calendar or sent mail first.

## Run locally

```sh
npm ci
npm run model:install
npm run build:beyond
npm start
```

Open [the portfolio](http://127.0.0.1:8080). Direct section requests retain the portal navigation. Questions use the local [Qwen3 model](https://huggingface.co/Qwen/Qwen3-1.7B-GGUF) and the published facts in concepts/data.json. The model cannot write to Google. Only the request review form submits details. Chat history is held in the browser tab and the last six messages are used for context. Request details are stored separately in SQLite and are retained until the owner removes them. The CLI prints personal information, so avoid shared terminals.

Bookings last 30 minutes, Monday through Friday, 6–9 pm Asia/Kolkata, with two hours' notice over the next 15 calendar days. Existing events marked busy are excluded. The server checks availability again at submission. A database uniqueness constraint prevents two simultaneous site bookings at the same time. Google Calendar does not lock a time against an outside change between the check and insertion.

## Hosting

For public use, run a single server with the Node backend behind HTTPS and a persistent private volume. Configure PORTFOLIO_DATA, PORTFOLIO_MODEL and CALLBACK_EMAIL. Supply GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET and GOOGLE_REFRESH_TOKEN through the host's secret manager or provision the private google.json on the server. Do not expose the project directory with another static server. Configure proxy limits, abuse controls, a request retention policy and email ownership verification before enabling public automatic invitations. Test with a separate calendar before production. Use `npm test` for offline checks.
