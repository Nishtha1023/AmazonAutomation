import { Page, expect } from '@playwright/test';;

export class CartPage  {
  readonly page: Page;
  readonly activeCart 
  readonly qtyIncrease
  readonly quantity
  readonly deleteBtn 
  readonly emptyBanner 
  readonly lineItems 
  readonly proceedToCheckoutBtn
  readonly cartCount;

  constructor(page: Page) {
    this.page = page;
    this.activeCart = this.page.locator(`#sc-active-cart`);

    this.qtyIncrease = this.page.locator(`xpath=//*[@data-action="a-stepper-increment"]`).first();
    this.deleteBtn = this.page.locator(`xpath=//input[@data-action="delete-active"]`).first();
    this.quantity=this.page.locator(`xpath=//span[@data-a-selector="inner-value"]`);
    this.cartCount = this.page.locator(`xpath=//span[@id="nav-cart-count"]`);
    this.emptyBanner = this.page.locator(`div.sc-empty-cart`);
    this.lineItems = this.page.locator(`div.sc-list-item-content`);
    this.proceedToCheckoutBtn = this.page.locator(`#sc-buy-box-ptc-button`).first();
  } 

  async waitForCart() {
    await expect(this.activeCart).toBeVisible();
  }

  async changeQuantity() {
    await this.qtyIncrease.click();
    await this.page.waitForTimeout(5000);

   // await this.qtyIncrease.selectOption(String(qty));
 //   await expect.poll(async () => await this.qtyIncrease.innerText(), { timeout: 10000 }).toBe(String(qty));
  }

  async getQuantity(): Promise<number> {
    const value = await this.quantity.innerText();
    return parseInt(value, 10);
  }

  async validateQuantity() {
    const actualQty = await this.getQuantity();
    expect(actualQty).toBe(2);
  }

  async removeItem() {
    await expect(this.deleteBtn).toBeVisible();
    await this.deleteBtn.click();

    await Promise.race([
      this.emptyBanner.waitFor({ state: 'visible' }),
      this.lineItems.waitFor({ state: 'detached' })
    ]);
  }

  async isEmpty(): Promise<boolean> {
    try {
      return await this.emptyBanner.isVisible();
    } catch {
      return (await this.lineItems.count()) === 0;
    }
  }

  async proceedToCheckout() {
    await expect(this.proceedToCheckoutBtn).toBeEnabled();
    await this.proceedToCheckoutBtn.click();
  }

}
