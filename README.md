# Finnish Foreign Office — FO-001 playable scenario build

A fictional Finnish Foreign Ministry simulator. The player is Doyle Young, Foreign Minister. This build makes **FO-001: Nordic Security Consultation** fully playable while leaving the other seven scenarios on their existing scenario flow.

## Files

- `index.html` — existing application shell and navigation.
- `styles.css` — existing visual system plus a compact, mobile-first FO-001 interface.
- `connection.js` — loads the browser scripts in a fixed order.
- `chat-config.js` — existing optional chat endpoint configuration.
- `fo001-data.js` — separate FO-001 country, directorate, offer, tone and commitment data.
- `fo001-engine.js` — deterministic scenario rules, partner responses, score changes, escalation and endings.
- `app.js` — existing screens and functions, with FO-001 wired into the scenario view.
- `manifest.webmanifest` — existing web-app metadata.
- `assets/sisu-mark.svg` — local application icon referenced by the page and manifest.
- `backend-config.js` — retained as supplied, but **not loaded**. Cloud saving remains off.

## Play FO-001

1. Open **Diplomatic scenarios** and select **FO-001 · Nordic Security Consultation**.
2. Each simulation day starts with three major actions.
3. Send structured proposals, consult Sweden or Norway, commission one of three directors, or conduct domestic consultation. Free-text notes are recorded but never award points by themselves.
4. Advance the simulation day to receive delayed Swedish and Norwegian responses and progress the diplomatic situation.
5. Ignoring the initiative triggers escalating diplomatic consequences. The game determines success, compromise or failure; withdrawal is an explicit ministerial choice.
6. The Prime Minister's review records the actual actions and score-change ledger.

## Persistence and boundaries

All campaign data remains in browser `localStorage` under the existing `ffoCampaignV1` key. FO-001 is added under `scenarioState['FO-001']`; existing saves and other scenario records are retained. The engine is deterministic and does not require the AI chat service. The chat service is optional color only and does not decide any FO-001 outcome.

This is a fictional simulation. It does not contact real governments or diplomatic missions. It does not use `backend-config.js` or cloud saving.

## Publish

Upload the contents of this folder to the root of the GitHub Pages repository. Ensure all listed JavaScript and CSS files are uploaded together. No build step or framework is required.

## Feedback and game elements update

- Every successful ministerial action now produces a visible confirmation toast and updates the action count.
- Three daily action pips show remaining major actions.
- Ministerial Momentum XP and achievement badges provide light game-style progression without affecting the five policy scores.
- Dispatching a proposal creates an in-game notification.
- When Sweden or Norway replies, an unread notification is added, the reply is shown in Reports & Correspondence, and advancing the day produces a visible alert naming the responding country and result.
- Notifications can be marked read. Their history remains in the FO-001 local save.

The update was syntax-checked and the deterministic engine tests were rerun, including delayed replies and notification creation. A full interactive browser test could not be completed in this environment; please verify the deployed GitHub Pages build on your phone.
