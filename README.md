# Finnish Foreign Office 1.5

A cumulative dashboard release based on the existing Finnish Foreign Office project. It retains the working chat integration and six-system additions, and includes the redesigned diplomatic cable detail interface.

## Included
- Existing dashboard, scenarios, staff directory, cable register and chat interface.
- Country Explorer, Daily Simulation, Meetings & Missions and Ministry Administration modules from the six-system build.
- Shared-state integration configuration and chat context integration from the v1.4 work.
- Redesigned cable modal: clear hierarchy, metadata grid, message and assessment sections, modern response field and responsive action buttons.

## Dashboard installation
Replace `index.html`, `app.js`, and `styles.css` in the GitHub repository with the files in this package. Keep `systems.js`, `chat-config.js`, `backend-config.js`, `news-config.js`, and the `assets/` directory from the package as appropriate. Preserve the currently working chat endpoint in `chat-config.js`.

## Backend
The server-side state integration requires the separate `FFO-Chat-Worker-v1.4.zip` deployment, a Cloudflare KV namespace bound as `STATE`, and a configured Cron Trigger. These are not activated by deploying the dashboard ZIP alone. See the Worker package's README.

## Data and security
The game state is a fictional simulation. The prototype state endpoint uses permissive CORS and does not provide user authentication. Do not store real confidential information or personal data in it. Add authentication and authorization before using it as a private production service.

## Release
Finnish Foreign Office 1.5 — 23 December 2026.
