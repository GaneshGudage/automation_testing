import { expect, Page } from '@playwright/test';

export class EcommercePage {
  readonly page: Page;
  readonly baseUrl: string;

  constructor(page: Page, baseUrl: string) {
    this.page = page;
    this.baseUrl = baseUrl;
  }

  async loginAndAddToWishlist() {
    // await this.page.goto(this.baseUrl);
    await this.page.getByTestId('nav-ecommerce').click();
    await this.page.getByTestId('ecommerce-sidebar').getByText('Shoes').click();
    const productGrid = this.page.locator('.product-card');
    const productCount = await productGrid.count();
    console.log(`Total number of products: ${productCount}`);
    await this.page.locator('//button[@aria-label="Add to wishlist"]').nth(2).click();
    console.log('Product added to wishlist');
  }


  async VerifyWishlistandaddtocart() {
    await this.page.locator('//button[@class="action-btn wishlist-btn"]').click();
    await expect(this.page.getByRole('heading', { name: 'MY Wishlist' })).toBeVisible();
    await this.page.getByRole('button', {name:'Add to Cart'}).click();
    await this.page.locator('//button[@id="close-wishlist-btn"]').click();
    console.log('Product added to cart from wishlist');
  }

  async Verifycartandcheckout(){
    await this.page.locator('//button[@class="action-btn cart-btn"]').click();
    await expect(this.page.getByRole('heading', { name: 'Shopping Cart' })).toBeVisible();
    await this.page.getByRole('button', { name: 'Checkout' }).click();
    console.log("Product from the cart is moved to checkout page");
  }
}
