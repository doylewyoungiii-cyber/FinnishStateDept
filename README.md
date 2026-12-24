# Finnish Foreign Office v2.6 — Autonomous Diplomatic Office

## What changed
- Cable-originated cases persist under one case ID on the Situation Board.
- A ministerial direction automatically assigns work to a named directorate lead based on the subject and instruction.
- Staff assignments have simulation-day deadlines. When the day advances, due assignments produce a staff report attached to the original case.
- Reports include an assessment, options, a staff recommendation, confidence and limitations. Staff have different strengths and institutional blind spots; some reports are provisional or late.
- A delivered report moves the case to **Awaiting outcome**. The Minister can issue another direction directly on the case, which commissions the next staff action. The case remains open until the Minister decides its outcome.
- The redundant top-level tabs for Diplomatic scenarios, Daily simulation, Ministry administration and Diplomatic missives have been removed. Their overlapping work is consolidated around Situation Board, Minister's Desk, Diplomatic cables, Meetings & missions, and the existing campaign record.

## Deploy
1. Replace the GitHub Pages site with the contents of this folder.
2. Keep the dedicated Finnish Foreign Office Worker and existing `STATE` KV binding from the previous release. The Worker source does not need to change for this client-side simulation engine.
3. Do not change or deploy anything to SISU.

## How the autonomous office works
1. Open an incoming cable and submit your first ministerial direction.
2. The engine assigns the task to an appropriate directorate lead and records it in the ministry task register.
3. Advance the simulation day from the Minister's situation room. On or after its due day, the staff task delivers a report to the original case.
4. Review the report and issue the next direction in that case. This commissions further work and keeps the case in the same lifecycle.

## Important limits
This is an autonomous **fictional simulation engine**, not a live research service or real Finnish government system. Staff reports are authored simulation outputs based on the case subject and task type; they are not live web research, real intelligence or verified diplomatic reporting. Staff assignments and reports progress when the simulation day is advanced, not while the browser is closed. Ministerial meetings are not silently booked. The existing chat Worker remains the separate conversational channel; the case engine does not call an LLM to invent staff reports. Browser-local state syncs through the existing Worker/KV bridge; it is not a multi-user transactional database.
