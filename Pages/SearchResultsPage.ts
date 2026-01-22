import { Page, expect, Locator } from '@playwright/test';

export class SearchResultsPage {
  readonly page: Page;
  readonly resultItems;
  readonly sortSelect;
  readonly cartButton;
  readonly firstProduct: (index: string) => Locator;
  readonly brandOption: (brand: string) => Locator;
  readonly genericBrandOption: (brand: string) => Locator;

  readonly firstResultInner: () => Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstProduct = (index: string) =>
    this.page.locator(`xpath=(//div[@data-cy="title-recipe"])[${index}]//a`);
    this.resultItems = this.page.locator('div.s-main-slot div[data-component-type="s-search-result"]');
    this.sortSelect = this.page.locator('select#s-result-sort-select');
    this.cartButton = this.page.locator('xpath=//button[@id="a-autoid-1-announce"]');

    this.brandOption = (brand: string) =>
      this.page
        .locator(`//span[text()="Brand"]/following::span[contains(@class,"a-list-item")]//span[text()="${brand}"]`)
        .first();

    this.genericBrandOption = (brand: string) =>
      this.page.locator(`//span[text()="${brand}"]`).first();

    this.firstResultInner = () =>
      this.resultItems.first().locator(`//div[@class="sg-col-inner"]`);
  }

  async waitForResults() {
    await this.page.locator('div.s-main-slot').waitFor({ state: 'visible', timeout: 15000 });
    const firstResult = this.resultItems.first();
    await firstResult.waitFor({ state: 'attached', timeout: 15000 });
    await firstResult.scrollIntoViewIfNeeded();
    await expect(firstResult).toBeVisible({ timeout: 15000 });
  }

  async countResults(): Promise<number> {
    return await this.resultItems.count();
  }

  async applyBrandFilter(brand: string) {
    const brandOpt = this.brandOption(brand);

    if (await brandOpt.count()) {
      await brandOpt.scrollIntoViewIfNeeded();
      await brandOpt.click();
    } else {
      const generic = this.genericBrandOption(brand);
      await generic.scrollIntoViewIfNeeded();
      await generic.click();
    }

    await this.waitForResults();
  }

  async sortBy(label: string) {
    await expect(this.sortSelect).toBeVisible({ timeout: 15000 });
    await this.sortSelect.selectOption({ label });
    await this.waitForResults();
  }

  async firstResultTitleText(expectedtitle: string) {
    const title = this.firstResultInner();
    await this.waitForResults();
    await expect(title).toContainText(expectedtitle);
  }

  async clickProductByIndex(index: number) {
    await this.firstProduct(String(index)).last().click();
  }

  async clickCartButton() {
    await this.cartButton.click();
  }
}
