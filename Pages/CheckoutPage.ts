import { Page, expect, Locator } from '@playwright/test';

export class SignInPage {
  readonly page: Page;
  readonly header: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = this.page.locator('xpath=//div[@id="authportal-center-section"]');
  }

  async isVisibleAndValid() {
    await expect(this.header).toBeVisible();
    await expect(this.header).toHaveText(/sign[- ]?in|login/i);
  }
}
