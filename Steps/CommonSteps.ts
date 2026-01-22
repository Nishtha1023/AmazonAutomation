import { Given, When, Then } from 'Fixtures/fixtures';
import { expect } from '@playwright/test';
import { DataTable } from 'node_modules/playwright-bdd/dist';

Given(`The user is on the Amazon home page`, async ({ pages }) => {
  await pages.homePage.gotoHome();
});

When(`The user searches for {string}`, async ({ pages }, term: string) => {
  await pages.homePage.search(term);
  await pages.searchResultsPage.waitForResults();
});

When(`The user opens the search result at index {int}`, async ({ pages }, index: number) => {
  await pages.searchResultsPage.clickProductByIndex(index);
});

When(`The user opens the search result at index {string}`, async ({ pages }, indexStr: string) => {
  const index = Number(indexStr);
  await pages.searchResultsPage.clickProductByIndex(index);
});


Then(`The user should see at least 1 search result`, async ({ pages }) => {
  const count = await pages.searchResultsPage.countResults();
  expect(count).toBeGreaterThan(0);
});

Then(`The page title should contain {string}`, async ({ pages }, term: string) => {
  const title = await pages.productPage.page.title();
  expect(title.toLowerCase()).toContain(term.toLowerCase());
});


When(`The user adds the item to the cart`, async ({ pages }) => {
  const previousCount = await pages.productPage.getCartCount();
  pages.scenarioContext.setString('previousCount', previousCount);
  await pages.productPage.addToCart();
});

When(`The user goes to the cart`, async ({ pages }) => {
  await pages.productPage.openCart();
  await pages.cartPage.waitForCart();
});

When(`The user applies brand filter {string}`, async ({ pages }, brand: string) => {
  await pages.searchResultsPage.applyBrandFilter(brand);
});

When(`The user sorts results by {string}`, async ({ pages }, sortLabel: string) => {
  await pages.searchResultsPage.sortBy(sortLabel);
});

Then(`The first result should mention {string}`, async ({ pages }, expectedTitle: string) => {
  await pages.searchResultsPage.firstResultTitleText(expectedTitle);
});

When('The user searches and adds  the following products to the cart:', async ({pages}, dataTable: DataTable) => {  
  const data=dataTable.hashes();
  for (const row of data) {
    const product = row["products"];
    const index = Number(row["index"]);
    await pages.homePage.search(product);
    await pages.searchResultsPage.clickProductByIndex(index);
    await pages.productPage.addToCart();
  }
});
