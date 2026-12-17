# Jovens Cybersecurity Portfolio — v25.17

Static HTML, CSS and JavaScript portfolio for Kean University coursework, research and security demonstrations.

## Run and deploy

Open `index.html` via a local static server (`python -m http.server 8000`), or deploy the repository to GitHub Pages. No build command, account or AI API key is needed for the local assistant. For a deployed project, all assistant script and content paths are relative.

## Jovens AI (v25.17)

Open the **Ask Jovens AI** launcher on the coursework pages or use `digital-person.html`. Assignment 9 now includes an interactive demonstration panel. The two interfaces share the same local retrieval engine and approved website action handlers. The assistant answers from the portfolio and a curated cybersecurity knowledge base, remembers the current topic across navigation in the same tab, and links to relevant pages. Full conversation text is not persisted across navigation.

Try `Explain Assignment 10`, `Which model performed best?`, `Open Assignment 11`, `Change background to blue`, `Make the text larger`, `Play music`, `Pause music`, `Play cybersecurity training video`, and `Restore original appearance`.

The core assistant is a rule-based intent and retrieval system, not a connected LLM. No Gemini API keys are requested or retained; obsolete key storage is removed on assistant pages. Local-folder editing is removed. The existing Netlify avatar function is retained as a historical optional backend file but the digital-person page uses local previews only. Voice recognition and speech synthesis depend on browser/device support and permission; recognition may use a browser vendor's online service. The digital-person portrait is processed only after the visitor chooses an image, and is kept in browser memory. Do not enter private data. Responses can be incomplete or incorrect.

Only the assignment and lab topics present in the archive can be confirmed. Exact numbering of Assignments 1, 4, 9.1 and 9.2 is not established by the saved files. The Assignment 9 research page and supplied AI-assistant rubric are both represented. Earlier experimental scores are distinguished from final external validation.

The assistant is intentionally not loaded on login/account pages; real credentials are not needed for this site. The existing login demonstration is not production authentication.

For test results and manual checks, see `JOVENS_AI_TEST_REPORT.md`. Run `node tests/assistant-engine.test.cjs` to repeat the simulated-browser unit tests.

## Assignment 5 – SQL Injection Lab
- `sql-injection-lab.html` compares vulnerable and secure SQL handling in a controlled simulation.
- Demonstrates input validation, parameterized queries, prepared statements, and secure database access.
- The page does not connect to or attack a real database.


## Assignment 9
- `assignment9.html` — Phishing URL research paper, 10-model comparison, CBSE proposed algorithm, robustness testing, and reproducibility downloads.


## V25.10 — Lab 4 and lab design refresh
Added Lab 4 using the newer 32-page completed report; updated all four networking lab layouts, navigation, evidence galleries and Jovens AI knowledge. This site displays recorded results; no scanning runs in the browser. Selected screenshots may show private-network addresses and device identifiers. Review before public deployment.

### V25.13 — Lab 5: Password Cracking
Added a report page with the supplied results, three-experiment comparison, evidence gallery and original source downloads. The report does not document a Step 12 result. No live password recovery is performed.


## Version 25.14 — Assignment 11
- Added `assignment11.html`, linked from every page.
- Replaced the older linked PDF in Assignment 9 and 10 with the current six-page paper. Earlier experimental dashboards remain clearly labeled as historical.
- Includes publication figures, CSV metrics, assignment guidelines, and experiment packages.

## Version 25.15 — Assignment 12 final project
- Start at `index.html` or `assignment12.html` for the final project, coursework directory, final paper, selected Kaggle dataset, course reflection and presentation walkthrough.
- Preserves the current six-page paper and earlier experimental evidence.
- All paths are relative for GitHub Pages project hosting. Static demonstrations work without server functions; Netlify AI endpoints require separate configuration and may not run on GitHub Pages.
- Login is a browser-local role simulation using fictional demonstration credentials; do not use real passwords. Review historical lab screenshots, reports and experiment archives for personal information before publishing publicly.
- Serve locally using `python -m http.server 8000` from the site folder.

## Version 25.16 — Lab 6
- Adds a Lab 6 report, observed test results, evidence gallery and PDF.
- Adds links in the site navigation, home page, lab series and final-project directory.
- Existing live camouflage demo is linked at https://jovenscowboy04.github.io/jovens-cybersecurity-portfolio/camouflage.html; the original binary image and its demo page were uploaded separately and are not included in this archive. Preserve them on GitHub.
