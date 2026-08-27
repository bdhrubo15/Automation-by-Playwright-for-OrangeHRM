const { test, expect } = require("@playwright/test");

const BASE_URL = "https://orangehrm.com/";

test.describe("OrangeHRM Website - Smoke & UI Tests", () => {

    test("validate OrangeHRM Website title", async ({ page }) => {
        await page.goto(BASE_URL);
        await expect(page).toHaveTitle(/OrangeHRM/);
    });

    test("validate page loads successfully (200 OK)", async ({ page }) => {
        const response = await page.goto(BASE_URL);
        expect(response.status()).toBeLessThan(400);
    });

    test("validate OrangeHRM logo is visible in header", async ({ page }) => {
        await page.goto(BASE_URL);
        const logo = page.locator("header img[alt*='OrangeHRM' i]").first();
        await expect(logo).toBeVisible();
    });

    test("validate main navigation menu is visible", async ({ page }) => {
        await page.goto(BASE_URL);
        const nav = page.locator("nav").first();
        await expect(nav).toBeVisible();
    });

    test("validate key navigation links are present", async ({ page }) => {
        await page.goto(BASE_URL);
        const expectedLinks = ["Products", "Pricing", "Resources"];
        for (const linkText of expectedLinks) {
            const link = page.getByRole("link", { name: linkText, exact: false }).first();
            await expect(link).toBeVisible();
        }
    });

    test("validate 'Request A Demo' CTA button is visible and clickable", async ({ page }) => {
        await page.goto(BASE_URL);
        const demoButton = page.getByRole("link", { name: /request.*demo/i }).first();
        await expect(demoButton).toBeVisible();
        await expect(demoButton).toHaveAttribute("href", /.+/);
    });

    test("validate clicking 'Request A Demo' navigates away from homepage", async ({ page }) => {
        await page.goto(BASE_URL);
        const demoButton = page.getByRole("link", { name: /request.*demo/i }).first();
        await demoButton.click();
        await page.waitForLoadState("domcontentloaded");
        expect(page.url()).not.toBe(BASE_URL);
    });

    test("validate footer contains copyright text", async ({ page }) => {
        await page.goto(BASE_URL);
        const footer = page.locator("footer");
        await expect(footer).toContainText(/©|copyright/i);
    });

    test("validate footer contains OrangeHRM branding", async ({ page }) => {
        await page.goto(BASE_URL);
        const footer = page.locator("footer");
        await expect(footer).toContainText(/OrangeHRM/i);
    });

    test("validate no broken heading structure (H1 exists)", async ({ page }) => {
        await page.goto(BASE_URL);
        const h1 = page.locator("h1");
        await expect(h1.first()).toBeVisible();
    });

    test("validate page is responsive on mobile viewport", async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 812 });
        await page.goto(BASE_URL);
        await expect(page.locator("body")).toBeVisible();
        // Mobile menu toggle is a common pattern - adjust selector once you inspect the live DOM
        const mobileMenuToggle = page.locator("[aria-label*='menu' i], button.hamburger, .menu-toggle").first();
        if (await mobileMenuToggle.count() > 0) {
            await expect(mobileMenuToggle).toBeVisible();
        }
    });

    test("validate page has no console errors on load", async ({ page }) => {
        const consoleErrors = [];
        page.on("console", (msg) => {
            if (msg.type() === "error") consoleErrors.push(msg.text());
        });
        await page.goto(BASE_URL);
        await page.waitForLoadState("networkidle");
        expect(consoleErrors, `Console errors found: ${consoleErrors.join(", ")}`).toHaveLength(0);
    });

});