import { test, expect } from '@playwright/test';

test('the home page loads and fits a phone screen', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle('WatchNext');
  await expect(
    page.getByRole('heading', { level: 1, name: 'What will you watch next?' }),
  ).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
});
