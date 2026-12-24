# Finnish Foreign Office v2.2 — Connected Simulation Engine

This release replaces the v2.0/v2.1-labelled dashboard with a visible v2.2 build and adds a central event ledger with automatic evaluation.

## Automatic evaluation
- Meeting completion is recorded by concluding the live meeting room; the meeting transcript becomes the evidence record.
- Diplomatic replies are recorded when sent.
- Routine delegated staff tasks auto-complete after their simulated delivery interval and produce a completion report.
- Missed task deadlines are evaluated on day advancement and affect the score.
- Score dimensions are updated by game events; users do not manually check off work.

## Install
1. Replace the GitHub Pages repository contents with this folder's contents.
2. Deploy `index.js` from `FFO-Chat-Worker-v2.2.zip` to `finnish-foreign-office-chat` only.
3. Keep Workers AI binding `AI` and KV binding `STATE`.
4. Verify `/health` and `/memory` after deployment.

## Persistence and limits
The event ledger currently persists in browser local storage. Ministerial memory and system state can sync through the Worker KV endpoints when `STATE` is bound. Browser-local data is not automatically merged across devices. This release does not claim remote deployment or cross-device sync until verified in the live environment. Routine staff task completion is simulated, not an external real-world action.

## Chat safety
The dashboard uses only `https://finnish-foreign-office-chat.doylewyoungiii.workers.dev/chat`. The SISU hostname is explicitly forbidden. Do not deploy this Worker to SISU.
