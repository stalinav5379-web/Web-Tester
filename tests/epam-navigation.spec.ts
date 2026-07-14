import { test, expect } from '@playwright/test';

test('Navigate to EPAM client work page', async ({ page }) => {
  // 1. Open EPAM homepage
  await page.goto('https://www.epam.com/');

  // 2. Open the Services menu in the header
  await page.getByRole('button', { name: 'Services', exact: true }).click();

  // 3. Click the Explore Our Client Work link
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  // 4. Verify the Client Work page is displayed
  await expect(page).toHaveURL(/\/services\/client-work/);
  await expect(page.getByRole('heading', { name: /Client Work/i })).toBeVisible();
});