# Finnish Foreign Office v2.5 — Cable-originated Situation Lifecycle

Every existing incoming cable is seeded as a persistent situation case. A ministerial response records the first direction, changes the case stage, and commissions a follow-up task selected from the wording of the instruction. Case history is displayed on the Situation Board.

## Deploy
1. Replace the GitHub Pages files with the contents of this folder.
2. Keep the dedicated Finnish Foreign Office Worker and existing STATE KV binding from v2.4.
3. Do not modify SISU.

## Acceptance test
Open an incoming cable, submit a ministerial recommendation mentioning a review, meeting/consultation, response, or negotiation. Open Situation Board: the case should appear under Active with the recommendation and a commissioned follow-up. Refresh and verify it remains.

## Scope and limitations
This release establishes the first cable-to-case workflow and persistent case history. Follow-up tasks are commissioned, not automatically completed. The wording-based routing is a prototype heuristic, not semantic adjudication. Server persistence uses the existing v2.4 localStorage-to-KV bridge; live multi-device conflict handling and live deployment have not been verified. A meeting proposal is currently represented as a case task; it does not silently book a ministerial meeting.
