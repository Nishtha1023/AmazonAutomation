
import { Page, expect } from '@playwright/test';
import { ProductPage } from './ProductPage';

export class SearchResultsPage {
  readonly page: Page;
  readonly resultItems;
  //readonly titleLink;
  readonly sortSelect;
  readonly firstProduct;
  readonly cartButton;
  

  constructor(page: Page) {
    this.page = page;
    this.firstProduct = (index:string) => this.page.locator(`xpath=(//div[@data-cy="title-recipe"])[${index}]`);
    this.resultItems = this.page.locator(`div.s-main-slot div[data-component-type="s-search-result"]`);
    //this.titleLink = (index:string) => this.page.locator(`xpath=(//h2[@class="a-size-medium a-spacing-none a-color-base a-text-normal"])[${index}]`);
    this.sortSelect = this.page.locator(`select#s-result-sort-select`);
    this.cartButton= this.page.locator(`xpath=//button[@id="a-autoid-1-announce"]`);
  }

  async waitForResults() {
    await this.page.locator(`div.s-main-slot`).waitFor({ state: "visible", timeout: 15000 });
    const firstResult = this.resultItems.first();
    await firstResult.waitFor({ state: "attached", timeout: 15000 });
    await firstResult.scrollIntoViewIfNeeded();
    await expect(firstResult).toBeVisible({ timeout: 15000 });
  }

  async countResults(): Promise<number> {
    return await this.resultItems.count();

  }

  
// async openFirstResult() {
//   await this.page.locator(`div.s-main-slot`).waitFor({ state: "visible", timeout: 30000 });
//   const firstResultLink = this.page.locator(`//div[@class="sg-col-inner"]`).first();
//   await firstResultLink.waitFor({ state: "attached", timeout: 30000 });
//   await firstResultLink.click({ timeout: 30000, force: true });
// }


  async applyBrandFilter(brand: string) {
    const brandOption = this.page
      .locator(`//span[text()="Brand"]/following::span[contains(@class,"a-list-item")]//span[text()="${brand}"]`)
      .first();

    if (await brandOption.count()) {
      await brandOption.scrollIntoViewIfNeeded();
      await brandOption.click();
    } else {
      const generic = this.page.locator(`//span[text()="${brand}"]`).first();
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

  async firstResultTitleText(expectedtitle:string) {
    const title = this.resultItems.first().locator(`//div[@class="sg-col-inner"]`);
    const firstTitle = await title.innerText();
    await this.waitForResults();
    await expect(title).toContainText(expectedtitle);
    //return (await title.innerText()).trim();
  }

  async clickfirstProduct() {
 
    await this.firstProduct("1").click();
    
  }

  async clickCartButton() {
    await this.cartButton.click();
  }

}
