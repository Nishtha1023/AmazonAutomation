import { Page, expect, Locator } from '@playwright/test';
import { CommonPage } from './CommonPage';

export class ProductPage {
  readonly page: Page;
  readonly commonPage: CommonPage;

  readonly title: Locator;
  readonly priceWhole: (index: string) => Locator;
  readonly availability: (index: string) => Locator;
  readonly addToCartButton: Locator;
  readonly cartIcon: Locator;

  readonly upsellDismissBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.commonPage = new CommonPage(page);

    this.title = this.page.locator('xpath=//span[@id="productTitle"]');
    this.priceWhole = (index: string) =>
      this.page.locator(`xpath=(//span[@class="a-price-whole"])[${index}]`);
    this.availability = (index: string) =>
      this.page.locator(`xpath=(//div[@id="availabilityInsideBuyBox_feature_div"])[${index}]`);
    this.addToCartButton = this.page.locator('xpath=(//input[@id="add-to-cart-button"])');
    this.cartIcon = this.page.locator('xpath=//a[@id="nav-cart"]');

    this.upsellDismissBtn = this.page.getByRole('button', { name: /No Thanks|Skip|Continue without/i });
  }

  async titleVisible() {
    await expect(this.title).toBeVisible();
  }

  async priceVisible() {
    await expect(this.priceWhole('1')).toBeVisible();
  }

  async availabilityVisible() {
    await expect(this.availability('1')).toBeVisible();
    await expect(this.availability('1')).not.toHaveText('');
  }

  async openCart() {
    await this.cartIcon.click();
    await this.page.waitForLoadState();
  }

  async addToCart() {
    // await expect(this.addToCartButton).toBeEnabled();
    await this.addToCartButton.click();

    try {
      await this.upsellDismissBtn.click({ timeout: 2000 });
    } catch {}

    await this.page.waitForTimeout(5000);
  }

  async getCartCount(): Promise<string> {
    const text = (await this.commonPage.cartCount.innerText()).trim();
    return text;
  }
}

