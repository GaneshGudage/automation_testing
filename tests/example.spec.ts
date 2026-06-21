import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';

test('home page loads', async ({ page }) => {
  const baseUrl = 'https://playwright.dev';
  const home = new HomePage(page, baseUrl);
  await home.open();
  await expect(page).toHaveURL(/playwright.dev/);
});
