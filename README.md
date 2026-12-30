# Hopcharge AI Agent

An independent, offline EV charger arrival demo using fictional records. No live dispatch integration, customer data, API keys or external calls.

## Try it

Download the repository ZIP, extract it and open Hopcharge.html in a browser. No installation or server required. Choose a simulated customer, enter “When will my EV charger arrive?” and select **Check arrival**.

| Customer | Expected behavior |
| --- | --- |
| C1 | Draft for HC-101 at 14:25 IST using the 13:55 update |
| C2 | Flag missing booking |
| C3 | Flag ambiguity. Add HC-301 to get 14:40 IST |
| C4 | Flag missing ETA |
| C5 | Flag conflicting updates with the same timestamp |
| C6 | Flag stale information |
| C7 | Flag overdue ETA |
| C8 | Flag withdrawn ETA without falling back to an older value |

## Design

A small English Naive Bayes classifier and keyword checks detect arrival questions. The agent filters active records by simulated customer and optional reference, selects the newest timestamp regardless of row order and validates the ETA before filling a reply template. Uncertain cases go to a temporary human review list. A reviewer should verify ownership and consult dispatch before responding. Nothing is sent.

The fixed clock is 14:00 IST on 12 June 2026. All times are same-day. The 30-minute freshness limit is illustrative. The selector simulates identity and provides no security. Reloading clears the queue. The small training set may misclassify unusual or mixed requests. Use fictional inputs only.

## Tests

Expand **Automated checks** and select **Run tests**. Alternatively run **node test.cjs** with Node.js (tested on v24). The runner executes the same 16 cases and checks UI script syntax. It does not automate a browser.

## Evaluation plan

Label 100 unseen fictional requests with expected action, booking and ETA. Include unfamiliar wording, cross-customer references and bad records. Measure fully correct decisions divided by total requests, correct drafts divided by all drafts, and correctly escalated unsafe cases divided by all unsafe cases. Track wrong-customer disclosures separately with a target of zero. Passing fixture tests does not establish field accuracy.

Randomize comparable cases between manual and assisted workflows. Time each through final review, including edits and escalations. Compare at similar accuracy. Weekly hours saved = (manual mean seconds - assisted mean seconds) × weekly volume / 3600. No measured productivity results yet.
