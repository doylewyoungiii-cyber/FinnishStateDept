# Finnish Foreign Office v2.7 — Situation Room & Correspondence Repair

## What changed
- The Minister’s Situation Room is the primary dashboard and now contains the live situation/case board plus the ministerial task and decision register.
- Removed the separate Minister’s Desk and separate Situation Board navigation entries.
- Added an outgoing diplomatic cable composer with recipient, priority, handling, subject, message and optional case attachment. Dispatches are recorded in the simulation and linked to a persistent case.
- Incoming cable review continues to create a case and route your ministerial direction to staff.
- Internal navigation returns to the Situation Room where appropriate.

## Install
Replace the GitHub Pages dashboard files with the contents of this ZIP. Keep the existing dedicated Finnish Foreign Office Worker and its `STATE` KV binding. Do not modify SISU.

## Cable behavior
Outgoing cable dispatch is simulated and recorded locally / synchronized through the existing FFO Worker state bridge. It does not transmit real diplomatic messages.

## Verification
JavaScript syntax, internal navigation targets, and archive integrity were checked. This package has not been tested in a live deployed browser.
