# ProofBug — product specification

## Problem

Bug reports often omit the context developers need to reproduce an issue. ProofBug helps a reporter collect the key details in a consistent format and download a Markdown report plus a Playwright test-file draft.

## Users

- People reporting a bug who want a simple, guided way to describe it.
- Developers or QA reviewers who need a concise, reproducible handoff.

## Features

- A static web form for bug title, page URL, reproduction steps, expected result, and actual result.
- Client-side validation for required fields and a valid page URL.
- Generate and download `report.md`, including a word count.
- Generate and download a Playwright test file using the supplied URL and report details as a starting point.
- Optionally list one Playwright click or fill action per line; unsupported or blank lines must mark the generated test as needing a fix.
- Clear form and download actions; works without an account, backend, or paid API.

## Out of scope

- Backend storage, accounts, authentication, collaboration, or report submission.
- Running browser tests, crawling pages, or guaranteeing generated tests are executable without user edits.
- Integrations, analytics, paid APIs, or hosting and deployment setup.
- Rich attachments such as screenshots, video, or console logs in the initial version.

## Test plan

Planned checks for a future implementation; none were run during this planning task.

- Confirm required fields and URL validation show useful errors and allow valid input.
- Generate both files from a complete example and verify their contents include all supplied fields.
- Check the report word count against a manually counted sample, with a documented counting rule.
- Check downloaded filenames and that generated text handles quotes, newlines, Unicode, and HTML/script-like input safely.
- Confirm reset clears the form and the app works locally in a current desktop browser without network services.
- Review the generated Playwright file as a draft and document any assumptions or placeholders.
