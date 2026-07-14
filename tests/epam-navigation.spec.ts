import { test, expect } from '@playwright/test';

test('Navigate to EPAM client work page', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  const servicesMenu = page.getByRole('button', { name: 'Services', exact: true });
  await expect(servicesMenu).toBeVisible();
  await servicesMenu.click();

  const clientWorkLink = page.getByRole('link', { name: 'Explore Our Client Work' });
  await expect(clientWorkLink).toBeVisible();
  await clientWorkLink.click();

  await expect(page).toHaveURL(/\/services\/client-work/i);
  await expect(page.getByRole('heading', { name: /Client Work/i })).toBeVisible();
});