import { test } from '@playwright/test';
import { EcommercePage } from '../pages/EcommercePage';
import { BesicElements } from '../pages/basic_elements';

test.beforeEach(async ({ page }) => {
  await page.goto('https://automationpracticehubapp.netlify.app/');
  await page.getByPlaceholder('Admin').fill('Admin');
  await page.getByPlaceholder('Hello@123').fill('Hello@123');
  await page.getByRole('button', { name: 'Sign In' }).click();
});

test('Automation_practice', async ({ page }) => {
  const homePage = new EcommercePage(page, 'https://automationpracticehubapp.netlify.app/');
  await homePage.loginAndAddToWishlist();
  await homePage.VerifyWishlistandaddtocart();
  await homePage.Verifycartandcheckout();
  await page.close();
});

test('Input Checks', async ({ page }) => {
  const Elements = new BesicElements(page, 'https://automationpracticehubapp.netlify.app/');
  await Elements.check_inputs('Ganesh', 'Gudge', 'test@ganesh.com', 'Hello@123');
  await page.close();
});

test('Button Checks', async ({ page }) => {
  const Elements = new BesicElements(page, 'https://automationpracticehubapp.netlify.app/');
  await Elements.check_buttons();
  await page.close();
})

test('Radio Button Checks', async ({ page }) => {
  const Elements = new BesicElements(page, 'https://automationpracticehubapp.netlify.app/');
  await Elements.check_redio_buttons();
  await page.close();
})