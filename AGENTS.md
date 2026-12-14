# ProofBug project guidance

- Keep the product a static HTML, CSS, and JavaScript app. Do not add a backend, login, paid API, or dependencies that require a service.
- Follow the scope in [`docs/spec.md`](docs/spec.md). This repository is in planning; do not implement app code unless asked.
- Keep bug report output readable Markdown and generate a downloadable Playwright test file from the entered report data.
- Treat user-entered text as untrusted input. Escape it when rendering HTML and safely encode it when generating files.
- Keep documentation and evidence accurate. Record only work that happened; distinguish planned checks from executed checks.
