const { test, expect } = require("@playwright/test")

test('validate OrangeHRM Website title', async ({ page }) => {

    await page.goto("https://orangehrm.com/");
    await expect(page).toHaveTitle(/OrangeHRM/);

})