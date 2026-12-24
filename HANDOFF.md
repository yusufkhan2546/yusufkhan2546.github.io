# Yusuf Khan portfolio handoff

The active website is **Beyond Code**. Start at index.html and beyond/main.jsx. The workspace is a copy of the original GitHub project. Changes are local, uncommitted and unpublished. The ZIP includes the working files without Git history.

## What to edit

- beyond/main.jsx renders the React portfolio and hash routes. beyond/style.css controls the layout. Edit these sources and rebuild beyond/app.js with npm run build:beyond.
- beyond/bridge.webp is the empty bridge artwork. Keep the floating particles, dot-matrix title and short reveal from beyond/portal.js. The walking character was removed. journey.js and walker.js are inactive.
- concepts/data.json supplies portfolio facts to both React and the AI. Rebuild the frontend and restart Node after changing it. Some profile facts also live in assistant/agent.mjs.
- beyond/assistant.jsx implements chat, booking and callback forms. assistant/server.mjs serves the site and API. assistant/agent.mjs handles local Qwen inference and generic off-topic responses. assistant/google.mjs and store.mjs handle calendar, Gmail and private SQLite persistence.
- book/ contains the reader and original book. src/ contains images, résumé and legacy previews. designs.html links to earlier concepts in design/, concepts/, cosmos/ and trail/. Preserve these as alternatives.
- The suggested roadmap is not an implementation request. No public deployment was performed.

## Run

On the original Mac, open the project directory and use the existing server at http://127.0.0.1:8080/ if it is running. Otherwise run npm start. On a new machine use Node 24 or later.

```sh
npm ci
npm run model:install
npm run build:beyond
npm test
npm start
```

The model installer downloads about 1.83 GB. On the original Mac it is already cached. Test the portal by typing “Show me your projects” and compare “How do I declare a variable in Apex?” with “Does Yusuf have Apex experience?”

## Pending integration

Read assistant/SALESFORCE_SETUP.md to connect Salesforce (Calendar `Event` availability & booking, callback `Task`, and project inquiry `Lead`). Until credentials are set, requests save locally in SQLite. Appointments are 30 minutes, weekdays 6–9 pm India time. Legacy Google helpers remain in assistant/google.mjs and assistant/SETUP.md for reference.

The ZIP excludes node_modules, model weights, credentials, local request records and Git metadata. It includes personal portfolio assets such as photos, résumé and the book. Keep private configuration outside the web folder. The AI and booking features require a Node server with persistent storage. GitHub Pages alone cannot run them.
