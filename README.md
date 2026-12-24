# British Secret Intelligence Service — Campaign Simulator v3.1

A fictional, turn-based SIS / MI6 leadership and analytical reasoning game. You play the Director-General of SIS. The experience takes inspiration from the institutional tension, political dialogue and international crises of *The West Wing* and *Madam Secretary*, without reproducing their characters or stories.

## Core experience
- Eight active fictional intelligence operations at campaign start.
- A single campaign clock: advance one day once, and all open operations, staff assignments, deadlines and reports advance together.
- Resolve an operation and it is permanently archived; a new operation enters the active portfolio.
- Persistent operation histories, incoming cables, staff assessments, decisions and campaign scorecard.
- British SIS personnel and stations, with varied strengths, institutional incentives and blind spots.
- Analytical play: distinguish evidence from inference, test competing hypotheses, identify confidence and gaps, and explain the reasoning behind decisions.
- Light gamification through objectives, progress, achievements and an enduring Director-General record.

## Keep only the useful systems
The game is designed around the Situation Room, Operations, Intelligence Cables, Staff & Directorates, Daily Turn, Campaign Record and Country Reference. The country reference is contextual background, not a source of live intelligence. The external news feed and external chat integration are disabled in this standalone release so the core game does not depend on unreliable third-party endpoints.

## Important boundaries
This is a fictional simulation. It does not conduct real intelligence activity, contact real services, handle real sources or transmit operational instructions. All people, incidents and operation details are fictional. It does not provide real-world espionage tradecraft. SIS / MI6 is the UK’s foreign intelligence service; MI5 is a separate domestic security service.

## Data and installation
Campaign state is stored locally in the browser under SIS-specific storage keys. This release does not sync across devices and does not modify any Cloudflare Worker. Upload the contents of this folder to the root of the GitHub Pages repository, preserving the file structure.

## Verification
JavaScript syntax checks and ZIP integrity checks were run. This package has not been deployed or fully tested in a live browser.
