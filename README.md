# Finnish Foreign Office 1.0

A diplomatic simulator dashboard adapted from the SISU 2.5 national-headquarters interface. The application uses the same dark-blue ministry operations layout and preserves the broad SISU-style navigation and working areas, while replacing intelligence-service content with diplomatic functions.

## Included areas
- Minister's situation room and daily briefing
- World watch and diplomatic priority map
- Eight ministry directorates
- Ministry staff, ambassadors and priority diplomatic missions
- Diplomatic communications with ministry personnel and fictional foreign counterparts
- Diplomatic cable inbox with ministerial responses and follow-up tasking
- Minister's desk, decision register and task tracking
- Eight playable diplomatic scenarios with explicit goals, milestones and selectable endings
- Agreements and initiatives tracker
- Six national objectives with editable ministerial policy notes

## Publish on GitHub Pages
1. Unzip this package.
2. Upload the contents of `Finnish-Foreign-Office-1.0` to the root of your GitHub Pages repository (or replace the previous SISU dashboard files in the repository).
3. Commit and push the changes.
4. Open the GitHub Pages URL and hard-refresh if the browser has cached the old application.

## Chat connection
`chat-config.js` retains the existing Cloudflare Worker endpoint. The dashboard uses new character IDs and diplomatic personas. Deploy the companion `Foreign-Office-Worker-1.0/worker.js` to the existing `sisu-team-chat` Worker before testing chat. The existing `AI` binding must remain configured.

## Persistence and simulation boundaries
- Scenario progress, decisions, tasking, cables reviewed, agreements, objective notes and chat history are saved in browser localStorage.
- This means records persist on the same browser but do not synchronize between devices or browsers.
- The dashboard does not run a true background simulation while closed. The local campaign day advances when the app is opened again. Autonomous event generation, server-side shared campaign state, push notifications and multi-user state are not included in this first release.
- Foreign counterpart channels are fictional role-play. They do not contact actual governments or real officials.
- The map uses OpenStreetMap tiles through Leaflet. Internet access is needed for map tiles.
