# Finnish Foreign Office v2.4 — Connected Event Projection

This release fixes the C-005 cable-response integration path. The response is written to the campaign decision record, systems cable record, institutional memory, central event ledger, connection event stream and evidence-based scoring ledger. It is synchronized through the dedicated Worker STATE KV endpoint.

## Deploy
1. Replace GitHub Pages files with this folder's contents.
2. Deploy the paired Worker v2.4 index.js to `finnish-foreign-office-chat`.
3. Keep `AI` and `STATE` bindings.
4. Do not modify SISU.

## Acceptance test
Open C-005, submit a non-empty ministerial response, then inspect the cable register, ministerial decisions, memory, scorecard/deliverables and refresh the page. The response should remain and the cable should show `Ministerial response submitted`. This is evidence of submission, not proof that the policy objective was achieved.

## Limitations
KV is eventually consistent and this single-player prototype has no authentication or concurrent-write conflict resolution. Do not store real sensitive information. Live remote deployment is not performed by this package.
