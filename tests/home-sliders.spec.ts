import { test, expect, Locator } from '@playwright/test';
import homepage from '../pages/home.page';


test('Home page contains only three sliders', async ({ page }) => {
  const homePage = new homepage(page, 'http://practice.automationtesting.in/');
  await homePage.verifySliders(
  );
});
test('test_arivels', async ({ page }) => {
  const homePage = new homepage(page, 'http://practice.automationtesting.in/');
  await homePage.arrivals();

});

test('test_clickable_image_add_to_basket', async ({ page }) => {
  const homePage = new homepage(page, 'http://practice.automationtesting.in/');
  await homePage.clickable_image_test();
});

test('test_verify_the_discription_of_the_product', async ({ page }) => {
  const homePage = new homepage(page, 'http://practice.automationtesting.in/');
  await homePage.verify_the_discription_of_the_product();
}); 
