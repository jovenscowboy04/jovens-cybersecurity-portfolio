# Jovens AI v25.17 — implementation and validation

## Scope
- Shared local coursework and cybersecurity retrieval engine; contextual follow-up and source links.
- Existing Gotham theme, research PDFs, labs, project files and reports retained from v25.16.
- Assignment 9 interactive demo panel and existing digital person use the same command engine.
- Approved website-only action handlers; no arbitrary script execution, folder editing or client-side API keys.
- Text input, optional microphone and speech synthesis, British English voice preference, avatar speaking animation, visible status and clear controls.
- Local avatar preview remains available, but no external image generation request is made.

## Requirement coverage
| Requirement | Implementation / evidence |
|---|---|
| Natural-language control | Background, theme, text size, reset, navigation, scroll, original audio, Spotify track selection, video and safe dashboard commands. Command handlers tested with simulated browser APIs. |
| Virtual assistant | Existing floating chatbot and digital-person interfaces. UI rendering and actual microphone/voice still need browser testing. |
| Coursework 1–9.2 | Source-linked answers for numbered topics and transparent uncertainty for 1, 4, 9.1, 9.2 (exact numbering not confirmed). |
| Cybersecurity education | All ten supplied questions have unit-tested local responses. |
| Follow-up questions | Current-topic context and selected follow-ups tested; not unrestricted conversation. |
| Security and privacy | Approved navigation destinations; user text rendered as text; old local-folder and browser API-key controls removed. Real browser security test remains pending. |
| AI model | Local retrieval and intent rules only. No live LLM connected; instructor acceptance of local-only approach is not guaranteed. |
| Deployment | Static relative asset paths; not yet deployed or tested on live GitHub Pages. |

## Test status
- 53/53 unit assertions passed using Node with simulated browser APIs. See `tests/assistant-engine.test.cjs` and test output below.
- All JavaScript files passed `node --check`.
- Static relative asset path audit of HTML pages found zero missing local file targets (does not prove external URLs or all anchors work).
- Full Chromium browser tests were attempted twice, but navigation was blocked by the environment (`ERR_BLOCKED_BY_ADMINISTRATOR`). No live browser rendering, actual audio/video, microphone, TTS, denial-of-permission or responsive layout pass is claimed.
- The optional external Spotify embed requires network access and its own play control. Actual browser playback can require a user gesture.
- Existing v25.16 research PDF retained unchanged; the latest Overleaf heading edits were not incorporated into the archived PDF.
- The Ferrari demonstration files were uploaded separately to GitHub and are not in the v25.16 baseline. This update does not delete or replace them. Review prior screenshots/report content for privacy before public publishing.

## Before submission — manual checks
1. Open the Assignment 9 page and verify the new panel and existing research content.
2. Click Ask Jovens AI and type all ten rubric questions. Check that each answer and source link is appropriate.
3. Ask `Explain Assignment 10`, then `Which model performed best?`, then `Show me the results`. Confirm navigation to Assignment 10. Ask about Assignment 11 separately and confirm the final research results are distinguished.
4. Try `Change background to blue`, `Make the text larger`, `Switch to purple theme`, `Restore original appearance`. Test appearance persistence across pages.
5. Try `Play music`, `Volume up`, `Pause music`, `Play cybersecurity training video`, `Pause video`, and `Stop video`. Verify the media actually plays and pauses. Try `Load Nangs` on Assignment 8; Spotify playback requires its own control.
6. Open the digital-person page; test spoken replies, voice input, stop, optional local avatar preview, and denied microphone permission. A supported browser and voice may be required.
7. Test on desktop and mobile, in a private browser window, and confirm the report PDF and prior assignments still open. Login/account pages intentionally do not have the chat launcher.
8. If the instructor requires a true generative AI service, obtain approval for a secure separate server-side endpoint; do not place an API key in public JavaScript.

## Unit test output

```text
PASS What is phishing, and how can I recognize a phishing email?
PASS How can I create a strong password?
PASS What is a denial-of-service (DoS) attack?
PASS What is the difference between DoS and DDoS attacks?
PASS How can I protect my computer from malware?
PASS What is SQL injection?
PASS How does multi-factor authentication work?
PASS What should I do if I suspect my computer has been hacked?
PASS How can I protect my personal information online?
PASS How can I identify a suspicious website?
PASS Course question 1
PASS Course question 2
PASS Course question 3
PASS Course question 4
PASS Course question 5
PASS Course question 6
PASS Course question 7
PASS Course question 8
PASS Course question 9
PASS Course question 9.1
PASS Course question 9.2
PASS Course question 10
PASS Course question 11
PASS Course question 12
PASS Lab 1
PASS Lab 2
PASS Lab 3
PASS Lab 4
PASS Lab 5
PASS Lab 6
PASS Historical results
PASS Contextual model comparison
PASS Final results
PASS Contextual final comparison
PASS Background state
PASS Font size
PASS Theme
PASS Light appearance
PASS Reset
PASS Navigation allowlist
PASS Contextual navigation
PASS Scroll
PASS File request refusal
PASS Script refusal
PASS Secrets refusal
PASS Music play
PASS Music volume
PASS Music pause
PASS Track change
PASS Video play
PASS Video pause
PASS Video stop
PASS Security topic follow-up
53/53 passed (simulated browser APIs)
```
