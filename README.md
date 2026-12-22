# Playwright Automation

End-to-end, UI and API tests (TypeScript + Playwright) for the Rahul Shetty Academy practice sites.

## Setup

```bash
npm ci
npx playwright install chromium   # add firefox webkit if you use them
cp .env.example .env              # then fill in credentials
```

## Running tests

| Command                                     | What it does                                   |
| ------------------------------------------- | ---------------------------------------------- |
| `npm test`                                  | All tests on the browsers listed in `BROWSERS` |
| `npm run test:smoke`                        | Only `@smoke` tests                            |
| `npm run test:regression`                   | Only `@regression` tests                       |
| `npm run test:api`                          | Only `@api` tests                              |
| `npm run test:headed`                       | Headed browser                                 |
| `BROWSERS=chromium,firefox,webkit npm test` | Cross-browser run                              |
| `npm run lint` / `format`                   | ESLint / Prettier                              |
| `npm run typecheck`                         | TypeScript check                               |

Reports: `playwright-report/` (HTML) and `extent-report/index.html` (custom Extent-style report).

## Configuration

All environment-specific values come from environment variables (see `.env.example`).
`.env` is git-ignored; in CI they are GitHub secrets (`PRACTICE_*`, `CLIENT_*`) and
variables (`BASE_URL`, `LEGACY_BASE_URL`).

## Structure

```
pages/        Page objects; all extend BasePage (navigation relative to baseURL)
tests/        UI specs; tests/practice, tests/api, tests/setup
tests/fixtures.ts   Custom fixtures that inject page objects
tests/setup/  Setup project: logs in via API once and saves storageState
utils/        env loading, test data, API helpers
reporters/    Custom Extent reporter
```

### Authentication

`tests/setup/client.setup.ts` logs in through the API and writes
`playwright/.auth/client.json`. Specs that need a signed-in user opt in with
`test.use({ storageState: CLIENT_AUTH_FILE })`, so they skip the login screen.

### Tags

`@smoke`, `@regression`, `@api` — set per test/describe with `{ tag: '@smoke' }`.

## Quality gates

A husky pre-commit hook runs lint-staged (ESLint + Prettier on staged files) and the
type check. CI runs lint, format check, type check and the tests; it also runs nightly
and on manual dispatch.
