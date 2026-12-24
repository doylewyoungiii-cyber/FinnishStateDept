# British Secret Intelligence Service — Director-General Campaign v4.0

A fictional, turn-based intelligence leadership and analytical reasoning game. This is not an operational tradecraft simulator and does not provide real-world instructions for covert activity.

## Core play
- One shared campaign day advances all active operations and the staff/world simulation.
- Eight initial fictional operations run concurrently. Resolving an operation archives its record and introduces a replacement.
- Each operation has a case dossier, evidence ledger, competing explanations, and a Director-General analytical judgement form.
- Judgements require a leading assessment, confidence level, disconfirming evidence and written reasoning.
- Campaign history is stored in browser local storage.

## Install
Publish the **contents** of this folder at the root of your GitHub Pages repository. Keep `assets/` and all JavaScript files alongside `index.html`.

## Persistence and services
Campaign state is browser-local. No cloud sync or chat endpoint is configured. Official country-reference links are external; core game navigation and operation play do not depend on third-party services.

## Testing
Run `node --check app.js`, `node --check systems.js`, `node --check situation-engine.js`, and `node test-sis-campaign.cjs`.

All people, cables, operations, reports and outcomes in the campaign are fictional.
