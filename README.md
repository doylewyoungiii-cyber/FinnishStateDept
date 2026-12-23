# Finnish Foreign Office v2.0 — Dashboard

Fictional diplomatic strategy and role-play simulation. This package is a dashboard deployment for the existing FinnishStateDept GitHub Pages project. It does not modify SISU.

## v2.0 additions
- Centralized `FFO_CHAT_CONFIG` pointing only to the dedicated Finnish Foreign Office Worker. A runtime hostname guard blocks the SISU Worker.
- Campaign scorecard for strategy, credibility, execution and relationships.
- Ministerial deliverables register with owners, deadlines and submit/accept/revision statuses.
- Turn-based diplomatic missives with a correspondence thread and simulated foreign response on the next player-advanced day.
- Live meeting room chat attached to scheduled meetings.
- Existing v1.6 country explorer, cables, scenario portfolio, administration and simulation modules retained.

## Deploy dashboard
1. Extract this ZIP. Upload the *contents* of `Finnish-Foreign-Office-2.0/` to the root of the `FinnishStateDept` GitHub repository, replacing the prior dashboard files.
2. Commit and allow GitHub Pages to publish.
3. Confirm `chat-config.js` contains `FFO_CHAT_CONFIG` and endpoint `https://finnish-foreign-office-chat.doylewyoungiii.workers.dev/chat`. Do not replace it with SISU settings.

## Worker deployment
Use the separately supplied `FFO-Chat-Worker-v2.0.zip`. Deploy its `index.js` to the existing `finnish-foreign-office-chat` Worker only. Do not deploy it to `sisu-team-chat`.

## Persistence and limitations
The legacy v1.6 systems retain their existing localStorage and optional KV state sync. New campaign additions are stored in browser localStorage, not yet synchronized to KV. Use the same browser/profile to retain this campaign record. Live counterpart replies are AI-generated fictional role-play. The first meeting implementation uses the Swedish counterpart persona; additional counterpart mapping is a planned extension. Diplomatic missive responses are turn-based simulated placeholders, not fully autonomous country-specific negotiation logic. Scenario branching is still inherited from the v1.6 scenario engine and has not yet been replaced with a full branching campaign graph.

## Smoke-test checklist
- Load dashboard and inspect browser console for JavaScript errors.
- Open Diplomatic communications and send a message; verify request goes to `finnish-foreign-office-chat.../chat`, never SISU.
- Open Campaign & scorecard; create a deliverable, submit it, then accept it; confirm execution score changes.
- Draft a missive, open it, send a reply, advance one simulation day, and confirm a foreign response appears.
- Schedule a meeting, open Meetings & missions, enter its live room and send an intervention.
- Refresh and confirm scorecard, deliverables, missives and meeting transcript remain in the same browser.
- Test mobile width and navigation.

Dashboard JavaScript passed Node syntax checks. It has not been deployed to GitHub Pages or Cloudflare from this environment.
