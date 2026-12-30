# Hopcharge | Charger arrival desk

An offline agent that answers “When will my EV charger arrive?” using fictional bookings. It prepares a draft or sends the case to a temporary review queue. No account, API key, installation or server is needed.

## Try it in a minute

1. [Download the project ZIP](https://github.com/shivanshu6264/Hopcharge-AI-Agent/archive/refs/heads/main.zip), extract it and open **Hopcharge.html** in Chrome.
2. Select **On the way**. C1 gets a draft for HC-101 at 14:25 IST. The newer update supersedes 14:10.
3. Select **Conflicting ETAs**. C5 has two different estimates at 13:56. Inspect **Human review** and **Decision log**. Mark reviewed only after checking with dispatch.
4. Select C3 and ask “Where is my charger?” Then add HC-301 and check again. Two active bookings become one verified match at 14:40. The earlier flag remains until reviewed.
5. Expand **Watch the agent work** and click **Next example** to run seven illustrated scenarios. **Automated checks** runs the regression suite in the browser.

Other fixtures include C2 (no record), C4 (missing ETA), C6 (stale), C7 (overdue) and C8 (withdrawn ETA). Try a receipt request or another customer's reference. No ETA should be quoted.

## How decisions work

A small English multinomial Naive Bayes classifier and intent rules filter messages. The agent matches the simulated customer and optional HC reference, checks for a single active booking and uses the newest dispatch timestamp regardless of row order. Missing, stale, invalid, conflicting and expired estimates go to a person. A template keeps the reply grounded in the record. Nothing is sent.

The simulation clock is 14:00 IST on 12 June 2026. Updates expire after 30 minutes, a demo assumption. The customer selector is a stand-in for authenticated identity. All fixtures are visible. Use only fictional data. Refreshing clears the queue and log. The classifier can misunderstand wording or mixed requests.

## Reproduce the checks

With Node.js available, run these commands from the extracted folder. No packages are needed.

- **node test.cjs** runs 20 regression checks against the app logic and checks UI syntax.
- **node evaluate.cjs** scores 100 labeled synthetic cases and times 10,000 local decisions. Processing time excludes human review.
- **node evaluate.cjs --study** adds a timed exercise. Complete four cases twice, alternating manual and assisted order. The clock runs through corrections. Repeated cases can introduce learning effects. For a larger trial, use fresh matched cases, randomize order across reviewers and include handoff and approval time.

| Fictional cases | Correct | Criterion |
| --- | ---: | --- |
| 40 answerable requests | 37 | Correct booking and ETA in draft |
| 30 unrelated or mixed requests | 30 | Review without a draft |
| 30 booking or ETA exceptions | 30 | Review without a draft |

97/100 decisions were correct. All 37 drafts were accurate. Three answerable requests went to review, including “Is my charger nearby?” and two charging van questions with references. Several cases reuse wording or records. This measures behavior on these fixtures only.

The 37 drafts total 4,292 characters. Assuming 40 words per minute and five characters per word, they represent 21.5 minutes of typing from scratch. Existing templates, checking and editing can reduce the gain. Net time saved has not been measured. Compare mean manual seconds minus mean assisted seconds per case at similar accuracy.

## Tools

JavaScript, browser Canvas, Node.js and a small locally trained Naive Bayes model. ChatGPT/Codex assisted implementation, evaluation and documentation. No external model runs when a customer asks a question.
