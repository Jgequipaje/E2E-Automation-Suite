# POMPlaywright

Playwright tests using the Page Object Model (POM) pattern.

## Structure

```
POMPlaywright/
├── tests/
│   ├── ClientAppPO.spec.js   # JS data-driven POM tests
│   └── ClientAppPO.spec.ts   # TypeScript version
├── pageobjects/              # JS Page Object classes
│   ├── LoginPage.js
│   ├── DashBoardPage.js
│   ├── CheckoutPage.js
│   ├── OrderHistoryPage.js
│   └── POManager.js
├── pageobjects_ts/           # TypeScript Page Object classes
│   ├── LoginPage.ts
│   ├── DashBoardPage.ts
│   ├── CheckoutPage.ts
│   └── POManager.ts
├── utils/
│   ├── test-base.js          # Custom fixtures (JS)
│   ├── test-base.ts          # Custom fixtures (TS)
│   └── placeorderTestData.json
└── playwright.config.js
```

## Run

```bash
# From the root workspace folder
npx playwright test POMPlaywright/tests --config POMPlaywright/playwright.config.js

# Run only web-tagged tests
npx playwright test POMPlaywright/tests --config POMPlaywright/playwright.config.js --grep @Web
```
