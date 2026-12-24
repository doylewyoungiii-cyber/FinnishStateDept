# British Secret Intelligence Service — Campaign Simulator v3.0

A fictional, turn-based SIS/MI6 intelligence leadership simulation. You play the Chief of SIS. It is inspired by the institutional tension, political dialogue and international crises of *The West Wing* and *Madam Secretary*, while remaining a fictional game.

## What changed
- Rebranded the dashboard from the British SIS to the British Secret Intelligence Service (SIS / MI6).
- Reframed the eight initial scenarios as intelligence operations involving liaison relationships, source credibility, leaks, crisis response, attribution and policy advice.
- Added a rotating operation pipeline: closing an operation archives its record and immediately opens a new operation, maintaining eight active slots.
- Preserved completed operations in the scenario history and director-level decision record.
- Retained the single shared campaign clock and the existing one-button daily advance. One turn processes the wider campaign rather than requiring a separate advance inside each operation.
- Preserved the existing local campaign storage key so the browser can retain its existing campaign data. The new SIS scenario records are stored alongside prior records.

## Turn-based play
Work across any active operation, review incoming cables, consult staff, assign work and record decisions. Use the single **Advance one day across all operations** control in Daily Simulation. The clock is player-controlled; no days pass while the browser is closed.

When an operation is closed, its result is archived and a replacement is introduced. A partial or failed outcome remains part of the record and may inform later storylines. The initial replacement pool is deliberately small and will cycle; it is a foundation for a larger narrative library.

## Important boundaries
This is a fictional simulation. It does not conduct real intelligence activity, contact real services, handle real sources or transmit operational instructions. All people, incidents and operation details are fictional. The game does not provide real-world espionage tradecraft. The existing optional chat Worker is not required for the campaign clock or operation replacement system; this package does not modify any Cloudflare Worker.

## Install
Upload the contents of this folder to the root of the GitHub Pages repository, replacing the previous dashboard files. Keep the file structure intact. No Worker changes are required for the campaign and operation features. SISU is a separate project and is not modified by this package.

## Verification
JavaScript syntax and archive integrity were checked. The package has not been live-deployed or fully browser-tested; verify the deployed site before treating it as production-ready.
