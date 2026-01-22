import { Page, Locator } from '@playwright/test';
import { ScenarioContext } from '../Utilities/ScenarioContext';

export class CommonPage {
  readonly page: Page;
  readonly scenarioContext: ScenarioContext;

  readonly getButtonByText: (input: string, browserPage: Page) => Locator;
  readonly getElementByText: (input: string, browserPage: Page) => Locator;

  readonly cartCount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.scenarioContext = new ScenarioContext();

    this.getButtonByText = (input: string, browserPage: Page) =>
      browserPage.getByRole('button', { name: input });

    this.getElementByText = (input: string, browserPage: Page) =>
      browserPage.locator(`//*[text()="${input}"]`);

    this.cartCount = this.page.locator('#nav-cart-count');
  }
}
