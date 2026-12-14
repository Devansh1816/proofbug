# ProofBug

During a workshop bug bounty, I struggled to turn bugs I found into clear reports. ProofBug helps collect the important details and prepare a useful handoff.

**Live app:** [proofbug.vercel.app](https://proofbug.vercel.app/)

## How to use it

1. Enter a bug title, page URL, steps to reproduce, expected result, and actual result.
2. Optionally enter text that should appear on the page. The generated test uses this as its visible-text assertion.
3. Optionally add test actions, one per line.
4. Review the Markdown preview and word count, then download `report.md` or the Playwright test draft.

Select **Load sample** to see an example. Everything is generated in your browser; there is no account or backend.

## Test action format

Use these forms, one action per line:

```text
click "Save"
fill "Display name" with "O'Connor"
```

`click` finds exact visible text. `fill` looks for a control by its accessible label. Blank or unrecognized lines mark the generated test as `fixme` with a reason. Review generated locators and actions before using them.

## Run the app and tests

Open `index.html` in a browser to use the app. To run the automated browser tests locally, install the dependencies and Chromium, then run Playwright:

```sh
npm install
npx playwright install --with-deps chromium
npm test
```

GitHub Actions also runs the tests on each push.

## Limitations

The generated Playwright test is a draft that needs review. You may need to adjust its selectors, actions, or expected-text assertion for the target page. ProofBug does not run the generated test against that page.

## How Codex was used

The evidence log records Codex helping create the initial plan, build the static app and test workflow, fix a generated-test assertion, and review and address source findings. It also records local checks and when browser or Playwright tests could not be run. See [docs/evidence.md](docs/evidence.md) for the dated record.
