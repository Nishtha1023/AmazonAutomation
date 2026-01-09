
import { Page, expect } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly title;
  readonly priceWhole;
  readonly availability;
  readonly addToCartButton;
  readonly cartIcon;
  readonly cartCount;

  constructor(page: Page) {
    this.page = page;
    this.title = this.page.locator(`xpath=//span[@id="productTitle"]`);

    this.priceWhole = (index: string) => this.page.locator(`xpath=(//span[@class="a-price-whole"])[${index}]`);
    this.availability = (index: string) => this.page.locator(`xpath=(//div[@id="availabilityInsideBuyBox_feature_div"])[${index}]`);
    // this.addToCartButton = (index:string) => this.page.locator(`xpath=(//div[@data-cy="asin-faceout-container"])[${index}]//button[text()="Add to cart"]`);
    this.addToCartButton = this.page.locator(`xpath=(//input[@id="add-to-cart-button"])`);
    this.cartIcon = this.page.locator(`xpath=//a[@id="nav-cart"]`);
    this.cartCount = this.page.locator(`#nav-cart-count`); 
  }

  async titleVisible() {
    await expect(this.title).toBeVisible();
    // await expect(this.title).toContainText();
  }

  async priceVisible() {
    await expect(this.priceWhole("1")).toBeVisible();
  }

  async availabilityVisible() {
    await expect(this.availability("1")).toBeVisible();
    await expect(this.availability("1")).not.toHaveText("");
  }
  async openCart() {
    await this.cartIcon.click();
    await this.page.waitForLoadState();
  }

  async addToCart() {
    await expect(this.addToCartButton).toBeEnabled();
    await this.addToCartButton.click();

    // Dismiss optional upsell/warranty dialog gracefully
    try {
      await this.page.getByRole("button", { name: /No Thanks|Skip|Continue without/i }).click({ timeout: 2000 });
    } catch {}

    await this.page.waitForTimeout(5000);
  }

  async getCartCount(): Promise<string> {
    const text = (await this.cartCount.innerText()).trim();
    return text;
  }
}
