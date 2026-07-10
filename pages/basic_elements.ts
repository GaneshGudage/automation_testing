import { expect, Page } from '@playwright/test';

export class BesicElements {
  readonly page: Page;
  readonly baseUrl: string;

  constructor(page: Page, baseUrl: string) {
    this.page = page;
    this.baseUrl = baseUrl;
 }

async goTobasicElementpage(){};

}