import { test } from '@playwright/test';
import { EcommercePage } from '../pages/EcommercePage';

test.beforeEach(async ({ page }) => {
  await page.goto('https://automationpracticehubapp.netlify.app/');
  await page.getByPlaceholder('Admin').fill('Admin');
  await page.getByPlaceholder('Hello@123').fill('Hello@123');
  await page.getByRole('button', { name: 'Sign In' }).click();

test('Automation_practice', async ({ page }) => {
  const homePage = new EcommercePage(page);
  await homePage.loginAndAddToWishlist();
  await homePage.VerifyWishlistandaddtocart();
  await homePage.Verifycartandcheckout();
  await page.close();
});

});