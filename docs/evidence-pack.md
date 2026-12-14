# ProofBug evidence pack

Effort details are included only where recorded in the evidence log. The user confirmed that Actions passed for `13f9664` and that Ship was a manual Vercel deployment.

| Stage | Proof (file or commit) | Model | Effort | Why |
| --- | --- | --- | --- | --- |
| Understand | `docs/spec.md`; planning entry in `docs/evidence.md` | Codex (GPT-6) | Not exposed in this session | User requested a one-month challenge plan describing the problem, users, and scope. |
| Plan | `docs/spec.md`, `AGENTS.md`; commit `bbf367b` | Codex (GPT-6) | Not exposed in this session | Establish the product requirements, boundaries, and repository guidance before implementation. |
| Build | `index.html`, `styles.css`, `app.js`; commits `44c78a5`, `07633ef` | Codex (GPT-6) | Not recorded | Implement the static bug-report form, downloads, optional page-text assertion, and Playwright action draft generation. |
| Test | `tests/app.spec.js`, `.github/workflows/playwright.yml`; commits `07633ef`, `e575b88`; user confirmed GitHub Actions passed for `13f9664` | Codex (GPT-6) | Not recorded | Add browser regression checks and CI; fix the expected string in the quoted-input test. Local Playwright execution was not recorded as successful. |
| Review | `docs/review.md`; commit `13f9664` | Codex (GPT-6) | Not exposed in this session | Review input handling, validation, keyboard/mobile use, and skipped actions; address three medium findings. The live-site review timed out. |
| Document | `README.md`, `docs/evidence.md`, `docs/evidence-pack.md` | Codex (GPT-6) | Not recorded | Explain use and limitations and collect stage evidence without inventing missing details. |
| Ship | Manual Vercel deployment, as reported by the user; live URL: https://proofbug.vercel.app/ | not recorded | not recorded | User stated the live site was deployed manually to Vercel. |
| Automate | `.github/workflows/playwright.yml`; user-confirmed Actions pass for commit `13f9664` | Codex (GPT-6) | Not recorded | Run the Playwright suite on pushes through GitHub Actions. |
