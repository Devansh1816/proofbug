# ProofBug evidence pack

The user reported the model and effort details below; they were added afterwards. The user also confirmed that Actions passed for `13f9664` and that Ship was a manual Vercel deployment. Any other unspecified details remain “not recorded.”

| Stage | Proof (file or commit) | Model | Effort | Why |
| --- | --- | --- | --- | --- |
| Understand | `docs/spec.md`; planning entry in `docs/evidence.md` | 6 Luna (reported by user; added afterwards) | High (reported by user; added afterwards) | Planning and understanding needed deeper reasoning, as reported by the user. |
| Plan | `docs/spec.md`, `AGENTS.md`; commit `bbf367b` | 6 Luna (reported by user; added afterwards) | High (reported by user; added afterwards) | Planning needed deeper reasoning, as reported by the user. |
| Build | `index.html`, `styles.css`, `app.js`; commits `44c78a5`, `07633ef` | 6 Luna (reported by user; added afterwards) | Medium (reported by user; added afterwards) | Routine work used medium effort to save usage, as reported by the user. |
| Test | `tests/app.spec.js`, `.github/workflows/playwright.yml`; commits `07633ef`, `e575b88`; user confirmed GitHub Actions passed for `13f9664` | 6 Luna (reported by user; added afterwards) | Medium (reported by user; added afterwards) | Test work and fixes used medium effort as routine work, as reported by the user. Local Playwright execution was not recorded as successful. |
| Review | `docs/review.md`; commit `13f9664` | 6 Luna (reported by user; added afterwards) | High (reported by user; added afterwards) | Review needed deeper reasoning, as reported by the user. |
| Document | `README.md`, `docs/evidence.md`, `docs/evidence-pack.md` | 6 Luna (reported by user; added afterwards) | Medium (reported by user; added afterwards) | Routine documentation used medium effort to save usage, as reported by the user. |
| Ship | Manual Vercel deployment, as reported by the user; live URL: https://proofbug.vercel.app/ | not recorded | not recorded | User stated the live site was deployed manually to Vercel. |
| Automate | `.github/workflows/playwright.yml`; user-confirmed Actions pass for commit `13f9664` | not recorded | not recorded | Run the Playwright suite on pushes through GitHub Actions. |
