import type { Page } from '@playwright/test';
import { HomePage } from './HomePage';
import { ProductPage } from './ProductPage';
import { CartPage } from './CartPage';
import { SearchResultsPage } from './SearchResultsPage';
import { SignInPage } from './CheckoutPage';
import { CommonPage } from './CommonPage';
import { ScenarioContext } from '../Utilities/ScenarioContext';

export class Pages {
  protected page: Page;

  readonly homePage: HomePage;
  readonly productPage: ProductPage;
  readonly cartPage: CartPage;
  readonly searchResultsPage: SearchResultsPage;
  readonly signInPage: SignInPage;
  readonly commonPage: CommonPage;
  readonly scenarioContext: ScenarioContext;

  constructor(page: Page) {
    this.page = page;

    this.scenarioContext = new ScenarioContext();

    this.commonPage = new CommonPage(page);
    this.homePage = new HomePage(page);
    this.productPage = new ProductPage(page);
    this.cartPage = new CartPage(page);
    this.searchResultsPage = new SearchResultsPage(page);
    this.signInPage = new SignInPage(page);
  }
}
