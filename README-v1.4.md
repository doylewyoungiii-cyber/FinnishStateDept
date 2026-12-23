# Finnish Foreign Office 1.4

This release connects the six gameplay systems to a shared Cloudflare KV state store and adds a scheduled daily simulation tick in the dedicated chat Worker.

## Dashboard deployment
Replace `index.html`, `styles.css`, `app.js`, `systems.js`, and `backend-config.js` in the GitHub repository with these versions. Keep the existing `chat-config.js` and its working chat endpoint. Deploy the dashboard through the existing GitHub Pages workflow.

## Worker deployment
Use `FFO-Chat-Worker-v1.4.zip` to update the existing `finnish-foreign-office-chat` Worker. Preserve its Workers AI binding named `AI`. Create a Cloudflare KV namespace and bind it to the Worker with variable name `STATE`. Then deploy.

## Daily advancement
Add a Cron Trigger to the chat Worker: `0 5 * * *` (05:00 UTC daily). The Worker advances the stored simulation day and appends one fictional event and cable each run. Dashboard interactions sync the current game state to KV.

## Important
The Worker /state API in this prototype is public and has permissive CORS. The simulation should contain fictional game data only, not confidential information or personal data. Add authentication before treating it as a private or production service.

The scheduled Worker advances the authoritative KV state, but the dashboard only refreshes remote state on load and after local changes. A later iteration should add push notifications, conflict resolution, stronger access controls, and richer event logic. The Cron trigger does not run until configured in Cloudflare.
