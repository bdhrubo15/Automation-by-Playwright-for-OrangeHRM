# Automation-by-Playwright-for-OrangeHRM
OrangeHRM Website - Smoke & UI Test Suite

Automated UI/smoke tests for the OrangeHRM corporate website (`https://orangehrm.com/`), built with [Playwright](https://playwright.dev/).

## Overview

This suite validates that the OrangeHRM marketing site loads correctly and that its key UI elements (navigation, CTA, footer, branding) are present and functional. It's designed as a lightweight smoke-test layer to catch broken deploys, missing elements, or console errors on the public-facing site.

## Tech Stack

- **Framework:** Playwright Test
- **Language:** JavaScript (Node.js)
- **Browser(s):** Chromium (configurable to Firefox/WebKit)

## Test File

`OrangeHRM_landingPage.spec.js`

## Test Cases

| # | Test Case | What It Verifies |
|---|-----------|-------------------|
| 1 | Validate OrangeHRM Website title | Page `<title>` contains "OrangeHRM" |
| 2 | Validate page loads successfully (200 OK) | HTTP response status is below 400 |
| 3 | Validate OrangeHRM logo is visible in header | Logo image renders in the header |
| 4 | Validate main navigation menu is visible | `<nav>` element renders on page load |
| 5 | Validate key navigation links are present | "Products", "Pricing", "Resources" links are visible |
| 6 | Validate 'Request A Demo' CTA is visible and clickable | CTA button renders and has a valid `href` |
| 7 | Validate clicking 'Request A Demo' navigates away from homepage | Click triggers navigation to a different URL |
| 8 | Validate footer contains copyright text | Footer text includes © / copyright |
| 9 | Validate footer contains OrangeHRM branding | Footer text includes "OrangeHRM" |
| 10 | Validate no broken heading structure (H1 exists) | At least one `<h1>` is visible on the page |
| 11 | Validate page is responsive on mobile viewport | Page renders correctly at 375x812; mobile menu toggle checked if present |
| 12 | Validate page has no console errors on load | No `console.error` events fire during page load |

## Prerequisites

- Node.js (v16+)
- npm

## Setup

```bash
npm install
npx playwright install
```

## Running the Tests

Run the full suite:
```bash
npx playwright test OrangeHRM_landingPage.spec.js
```

Run in headed mode (see the browser):
```bash
npx playwright test OrangeHRM_landingPage.spec.js --headed
```

Run with a single worker (recommended for this site — see Known Issues):
```bash
npx playwright test OrangeHRM_landingPage.spec.js --workers=1
```

View the HTML report after a run:
```bash
npx playwright show-report
```

## Known Issues / Notes

- **Rate limiting (429s):** `orangehrm.com` is behind a CDN/WAF that can rate-limit concurrent requests from parallel workers, causing timeouts and failed resource loads. Run with `--workers=1` for a reliable pass, or add a custom `userAgent` in `playwright.config.js`.
- Selectors for the logo, navigation links, and CTA button are written to be resilient (role/text/attribute-based) but should be verified against the live DOM, since markup can change between deployments.
- `page.goto()` calls default to `waitUntil: "load"`; consider switching to `"domcontentloaded"` if timeouts persist under load.

## Author

Badruddoza Dhrubo — Manual QA / SQA Portfolio
