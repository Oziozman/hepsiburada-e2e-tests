import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly cartProductName: Locator;
  readonly cartProductPrice: Locator;
  readonly continueWithoutLoginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.continueWithoutLoginButton = page
      .getByRole('button', { name: /üye olmadan devam et|girişsiz devam/i })
      .or(page.getByText(/üye olmadan devam/i));
    this.cartItems = page.locator('[data-test-id="cart-item"]')
      .or(page.locator('[class*="cartItem"]'));
    this.cartProductName = page
      .locator('[data-test-id="cart-item-name"]')
      .or(page.locator('[class*="product-name"]')).first();
    this.cartProductPrice = page
      .locator('[data-test-id="cart-item-price"]')
      .or(page.locator('[class*="price"]')).first();
  }

  async continueWithoutLogin() {
    try {
      await this.continueWithoutLoginButton.waitFor({ state: 'visible', timeout: 5000 });
      await this.continueWithoutLoginButton.click();
    } catch {
      // Login popup çıkmadıysa devam et
    }
  }

  async getCartProductName(): Promise<string> {
    return await this.cartProductName.innerText();
  }

  async getCartProductPrice(): Promise<string> {
    return await this.cartProductPrice.innerText();
  }
}