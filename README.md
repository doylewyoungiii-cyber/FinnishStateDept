# Finnish Foreign Office 1.6

This release refines the scenario workspace with modern responsive styling and connects staff chat to the simulation's structured records.

## Dashboard deployment
Replace `index.html`, `app.js`, and `styles.css` in the GitHub repository with these v1.6 files. Keep `systems.js`, `chat-config.js`, `backend-config.js`, `news-config.js`, and `assets/` from the current project. Preserve the existing working chat endpoint in `chat-config.js`.

## Chat Worker deployment
The dashboard now sends country dossiers and connected game state in the chat request. To make diplomats actually use that information, update the separate `finnish-foreign-office-chat` Cloudflare Worker using `FFO-Chat-Worker-v1.6.zip`. Keep the existing AI binding `AI` and KV binding `STATE`. This is a Cloudflare Worker code update, not a GitHub Pages update.

## Deployment order
1. Deploy the dashboard files through GitHub Pages.
2. Update and deploy the dedicated chat Worker.
3. Hard-refresh the dashboard and test country, cable, agreement and meeting questions.

The existing SISU Worker is not modified.
