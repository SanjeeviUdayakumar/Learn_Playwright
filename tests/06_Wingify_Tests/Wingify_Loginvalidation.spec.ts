import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://wingify.com/free-trial/');
  await page.locator('#free-trial-step1-email').fill('invalid@example.com');
  await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox').click();
  await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox').click();
 await page.locator("(//button[@data-qa='page-su-submit'])[1]").click();
  await expect(page.locator("//div[contains(text(), \"doesn't look like a business domain. Please use your business email.\")]")).toBeVisible();
});
