# Project evidence log

| Date | Stage | Model | Reasoning effort | Why | Result | Commit |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-14 | Planning | Codex (GPT-6) | Not exposed in this session | User requested planning documents only for the one-month Codex challenge. | Created the product specification, repository guidance, and this evidence log. No app code or tests were run. | This entry is included in the commit that adds these documents; see Git history. |
| 2026-12-14 | Implementation update | Codex (GPT-6) | Not exposed in this session | User reported that the generated test incorrectly asserted the full expected-result sentence. | Added an optional visible-page-text field; the sample uses `O’Connor`. The generated test asserts that text, or calls `test.fixme` with an explanation when it is blank. User reports testing the page manually in Chrome. Browser checks by the assistant were blocked (local `file:` navigation was disallowed and the local server could not start because Python was unavailable). | Included in this commit; see Git history. |
