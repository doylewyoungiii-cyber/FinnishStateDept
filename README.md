# Finnish Foreign Office v2.3 — Central Connection Layer

This release prioritizes the connection layer before adding more gameplay screens.

## What changed
- `connection.js` boots before application modules, loads the shared Worker state, hydrates FFO browser records, then loads the application modules in their existing dependency order.
- All FFO-prefixed localStorage writes are captured and debounced into one central `/state` snapshot. The existing systems module no longer overwrites the shared KV record with its isolated systems-only object.
- The snapshot includes campaign, ministry systems, memory, gameplay, score ledger and event records. Browser storage remains a local cache; Cloudflare KV is the shared server-side record.
- Cable responses now emit a central ledger event, create a ministerial memory decision, and create evidence for automatic scoring/deliverable evaluation.
- A visible sync indicator reports local/server status.
- The dashboard visibly identifies itself as v2.3.

## Deploy
1. Replace the GitHub Pages repository contents with this package's contents.
2. Deploy the Worker `index.js` from the companion v2.3 Worker package to `finnish-foreign-office-chat`.
3. Keep the `AI` binding and bind `STATE` to the existing Cloudflare KV namespace `FFO_STATE`.
4. Keep `backend-config.js` pointed at `https://finnish-foreign-office-chat.doylewyoungiii.workers.dev/state`.
5. Do not deploy to or modify the SISU Worker.

## Important limitations
- Cloudflare KV is eventually consistent and this implementation is designed for one ministry/player writer, not concurrent multi-user editing. Simultaneous tabs/devices can still create last-write-wins conflicts.
- The Worker `/state` API is not authenticated. Treat the game as non-sensitive fictional data; do not put real confidential or personal information in it. Add access control before any real sensitive use.
- This connection layer synchronizes existing module records; it does not magically make every old UI action semantically complete. Cable response is wired to the central event ledger as a concrete integration example. Additional actions should emit typed events through `FFO_LEDGER.emit` and/or `FFO_CONNECTION.record`.
- No remote deployment or live browser test has been performed from this build environment.
