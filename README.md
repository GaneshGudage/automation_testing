
# automation_testing (TypeScript + Playwright)

This repository is a TypeScript Playwright test scaffold. It includes a sample test, a small `helpers/helper.ts` utility, and a Page Object example.

Getting started

1. Install dependencies:

	```powershell
	npm install
	npx playwright install
	```

2. Run tests:

	```powershell
	npx playwright test
	```

Repository layout

- `tests/` — Playwright test files (`.spec.ts`)
- `helpers/` — utility helpers (e.g., `helper.ts`)
- `pages/` — page objects
- `playwright.config.ts` — Playwright config
- `package.json` — npm scripts and deps
- `.github/workflows/` — CI workflow

Helper file

- The file you requested is `helpers/helper.ts`. It contains small utilities useful across tests.

Scenario name 1
Case 1
1) Open the browser
2) Enter the URL “http://practice.automationtesting.in/”
3) Click on Shop Menu
4) Now click on Home menu button
5) Test whether the Home page has Three Sliders only
6) The Home page must contains only three sliders

case 2
1) Open the browser
2) Enter the URL “http://practice.automationtesting.in/”
3) Click on Shop Menu
4) Now click on Home menu button
5) Test whether the Home page has Three Arrivals only
6) The Home page must contains only three Arrivals

case 3
1) Open the browser
2) Enter the URL “http://practice.automationtesting.in/”
3) Click on Shop Menu
4) Now click on Home menu button
5) Test whether the Home page has Three Arrivals only
6) The Home page must contains only three Arrivals
7) Now click the image in the Arrivals
8) Test whether it is navigating to next page where the user can add that book into his basket.
9) Image should be clickable and shoul navigate to next page where user can add that book to his basket