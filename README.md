# AI-Assisted QA Automation — Playwright + TypeScript

End-to-end test automation covering **UI and API testing**, built with Playwright and TypeScript using an AI-first development workflow (scaffolded and refactored with Cursor and Claude Code).

## What this demonstrates

- **UI automation** with the Page Object Model (`pages/TodoPage.ts`)
- **Cross-browser execution** — Chromium, Firefox, and WebKit
- **Data-driven testing** from fixtures (`fixtures/test-data.ts`)
- **API testing** with status, payload, and error-path assertions
- **Schema verification** of API responses using `zod` (`tests/api/users.spec.ts`)
- **CI integration** via GitHub Actions (`.github/workflows/playwright.yml`)
- **HTML reporting** out of the box

## Stack

Playwright Test · TypeScript · Node.js · zod · GitHub Actions

## Project structure

```
qa-ai-automation/
├── pages/            # Page Object Models
├── fixtures/         # Reusable test data
├── utils/            # API client wrapper over the request fixture
├── tests/
│   ├── ui/           # UI specs (TodoMVC flows)
│   └── api/          # API specs (REST + schema validation)
├── .github/workflows # CI pipeline
├── playwright.config.ts
└── tsconfig.json
```

## Running locally

```bash
npm install
npx playwright install      # one-time browser download
npm test                    # run everything
npm run test:ui             # UI tests only
npm run test:api            # API tests only
npm run test:headed         # watch the browser run
npm run report              # open the HTML report
```

## Test targets

- **UI:** https://demo.playwright.dev/todomvc — Playwright's public demo app
- **API:** https://jsonplaceholder.typicode.com — public REST sandbox

Both are stable public endpoints, so the suite runs out of the box with no local setup.

## AI-first workflow

This suite uses AI coding tools as the primary development workflow rather than as an afterthought:

- **Cursor (Composer / Agent mode)** to scaffold the project structure and page objects across multiple files at once.
- **Claude Code** to generate edge-case API scenarios from the endpoint contract and to tighten assertions.

The point isn't to write tests by hand faster — it's to let AI handle boilerplate (page objects, fixtures, CI config) so effort goes into coverage and test strategy.
