# Finnish Foreign Office v2.1 — Institutional Memory & Meeting Intelligence

## What's new
- Persistent ministerial memory for recorded positions, decisions, commitments and staff notes.
- Memory is injected into live meeting chat context so counterparts can respond consistently with the established diplomatic record.
- Conversation text can generate a meeting proposal. Proposals require ministerial approval before a meeting is added to the simulation calendar.
- Memory uses browser localStorage immediately and synchronizes to the dedicated Worker when the KV `STATE` binding is configured.
- Separate Worker KV key `foreign-office-memory`; existing simulation state key remains untouched.

## Deploy
1. Replace the GitHub Pages repository contents with this package's dashboard files.
2. Deploy `index.js` from `FFO-Chat-Worker-v2.1.zip` to the existing `finnish-foreign-office-chat` Worker only.
3. Ensure the Worker has Workers AI binding `AI` and KV namespace binding `STATE`.
4. Keep `chat-config.js` pointed at `https://finnish-foreign-office-chat.doylewyoungiii.workers.dev/chat`. SISU is separate and must not be edited.
5. Hard refresh the dashboard.

## Important behavior and limitations
- Automatic meeting generation is a proposal, not an automatic commitment. The Minister approves or dismisses each proposal.
- Memory sync is shared through the configured KV namespace. Without KV, the browser-local copy remains available only in that browser/profile.
- This is fictional role-play. It does not contact actual governments or officials.
- The memory interface is intentionally explicit: positions, decisions and commitments are recorded by the player; conversational cues generate meeting proposals. It does not silently turn every sentence into a permanent policy position.

## Verification performed
JavaScript syntax checks and ZIP integrity checks were run locally. Remote Cloudflare deployment, GitHub Pages deployment, and live browser/AI behavior have not been verified from this environment.
