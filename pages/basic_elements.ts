import { expect, Page } from '@playwright/test';

export class BesicElements {
  readonly page: Page;
  readonly baseUrl: string;

  constructor(page: Page, baseUrl: string) {
    this.page = page;
    this.baseUrl = baseUrl;
 }

async check_inputs(FN:string,LN:string,email:string,password:string){
  // await this.page.goto(this.baseUrl);
  await this.page.getByRole('textbox', {name: 'First Name'}).fill(FN);
  await this.page.getByRole('textbox', {name: 'Last Name'}).fill(LN);
  await this.page.getByPlaceholder('Enter your email').fill(email);
  await this.page.getByPlaceholder('Enter your password').fill(password);
  await this.page.locator('#feedback').fill('This is a test feedback message.');
  await this.page.locator(`//button[@name='submit-btn']`).nth(0).click();
  await expect(this.page.locator('#submit-success-message')).toHaveText('details saved successfully');
  console.log('Input fields filled and submitted successfully.');
};

async check_buttons(){
  await this.page.getByRole('button', {name: 'Submit'}).nth(1).click();
  await expect(this.page.locator('#button-alert')).toHaveText('Form submitted successfully!');
  await this.page.locator('#save-btn').click();
  await expect(this.page.locator('#button-alert')).toHaveText('Data saved!');
  await this.page.locator('#reset-btn').click();
  await expect(this.page.locator('#button-alert')).not.toBeVisible();
  console.log('Buttons clicked and verified successfully.');
}

async check_redio_buttons(){
  
  await this.page.getByTestId('gender-male').click();
  await expect(this.page.locator(`//p[@class='mt-md']`)).toContainText('Selected: male');
  const text =  await this.page.locator(`//p[@class='mt-md']`).textContent();
  console.log(text);
  
  await this.page.getByTestId('gender-female').click();
  await expect(this.page.locator(`//p[@class='mt-md']`)).toContainText('Selected: female');
  const text2 =  await this.page.locator(`//p[@class='mt-md']`).textContent();
  console.log(text2);
  
  await this.page.getByTestId('gender-other').click(); 
  await expect(this.page.locator(`//p[@class='mt-md']`)).toContainText('Selected: other');
  const text3 =  await this.page.locator(`//p[@class='mt-md']`).textContent();
  console.log(text3);

}
}