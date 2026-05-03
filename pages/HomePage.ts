import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly firstProduct: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstProduct = page.getByRole('link', { name: /listene ekle:/i }).first();
  }

  async goto() {
    await this.page.goto('https://www.hepsiburada.com');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickFirstProduct(): Promise<Page> {
    const popupPromise = this.page.waitForEvent('popup');
    await this.firstProduct.click();
    const productPage = await popupPromise;
    await productPage.waitForLoadState('domcontentloaded');
    return productPage;
  }
}