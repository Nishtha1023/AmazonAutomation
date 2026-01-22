import { Page, expect, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchSubmit: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = this.page.locator('#twotabsearchtextbox');
    this.searchSubmit = this.page.locator('#nav-search-submit-button');
  }

  async gotoHome() {
    await this.page.goto('https://www.amazon.com/');
    await expect(this.searchBox).toBeVisible();
  }

  async search(term: string) {
    await this.searchBox.fill(term);
    await this.searchSubmit.click();
  }
}
