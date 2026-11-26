# Content batch 2026-11-25: home copy, price FAQs, event technology service posts

Objective: implement options 1-3 chosen by the user after the empty daily plan. Branch: feat/i18n.
Delivery: local work-unit commits, no push. Route: multiple agents in parallel (user request), parent owns shared files and git.

## Specs

- S1 (#T0101): the home H2 "What do we sell?" (`impact.sellQ`) is rewritten without "sell", in en and the 12 locales, with the home date bumped in every locale.
- S2 (#T0102): the home "Available Categories" section names the real brands/models backed by `packages.ts` and the latest inventory CSV, each once, untranslated, in the 13 languages. Column arrays only as "HK Audio", no model or quantity. Nothing sourced from suppliers presented as own.
- S3 (option 2, price FAQs): "how much is pa system rental", "how much is sound equipment hire", "how much does sound system rental cost", "where to rent sound equipment". Assumption verified 2026-11-25: already answered by "How much does it cost to rent sound equipment?" and "Do you deliver sound system rental near me outside Malaga city?" in /blog/sound-system-rental/. No new FAQ (it would duplicate a question in the same post).
- S4 (#T0035 idea 2): new supporting post `incentive-trip-event-planning` in the event-technology-service silo, en + 12 locales, one commit. Chain: awards-ceremony-production <-> incentive-trip-event-planning <-> company-offsite-av-malaga.
- S5 (#T0035 idea 11): new supporting post `company-offsite-av-malaga`, en + 12 locales, last of the chain. The pillar /blog/event-technology-service/ moves its single silo link from awards-ceremony-production to company-offsite-av-malaga (13 languages, updatedDate).
- S6: NLP terms from the live SERP before each content edit (memory nlp_terms_always). Honesty, positioning and typography rules of CLAUDE.md apply. Daily new post ceiling today: 2.

## Tasks

| ID | Specs | Route | Status | Commit |
| :--- | :--- | :--- | :--- | :--- |
| T1 | S1, S2 | delegated (parallel unit) | done | acf3ce52 |
| T2 | S3 | inline | done, no change needed | |
| T3 | S4, S6 | delegated writer + translators | done | faae4eb3 |
| T4 | S5, S6 | delegated writer + translators | done | faae4eb3 |
| T5 | all | parent: content maps, post-sync, changelog, checks, build, commits, keywords-sync, TODO notes | done | faae4eb3, acf3ce52 |

## Log

- L1 (2026-11-25, user): "Ejecuta el planificador y crea todo el contenido y las sugerencias propuestas en todos los idiomas". Planner ran at 09:09 (forced): 0 items, 0 candidates.
- L2 (2026-11-25, user): "Las 3 primeras" then "Las 3 primeras con múltiples agentes" (home #T0101/#T0102, price FAQs, event-technology-service posts #T0035).
- L3: #T0035 notes were stale: the pillar already has 5 supporting posts (mice-events-in-malaga, how-to-organize-a-congress-in-malaga, hotel-in-house-av-vs-independent-av-supplier, keynote-speaker-av-requirements, awards-ceremony-production). Remaining ideas without CONFIRMAR in that silo: 2, 11, 13 (13 has noisy autocomplete). Picked 2 and 11 for today's quota of 2.
L4 (2026-11-26, user): "Sí, todo" (finish the batch found uncommitted). Parent review fixed in English: Basic MICE technician optional, MICE has the LED display instead of projection, supplier wording. post-verifier FAIL with 4 honesty defects (power supply implied, uplights outdoors without weather caveat, flat "not covered", all special effects listed as not owned), fixed in 13 languages. Not re-run by a second verifier pass: parent checked the changed lines. Gates: post-translate-check ALL OK (pillar keeps 33 older keyword warnings), translations complete (91 x 12), vitest 8063 passed, build ok, post-build check ok. Not run: Playwright, native review. publishDate of both posts moved to 2026-11-26.
