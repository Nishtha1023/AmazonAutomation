import { expect } from "@playwright/test";
import { Given, Then, When } from "Fixtures/fixtures";

Then(`The user opens the first search result`, async ({ pages }) => {
  await pages.searchResultsPage.clickfirstProduct();
  pages.scenarioContext.setString("previousCount", await pages.productPage.getCartCount());
});

Then("The user should see at least {int} search result", async ({ pages }, arg: number) => {
  const count = await pages.searchResultsPage.countResults();
  expect(count).toBeGreaterThan(arg);
});

Then(`The page title should contain {string}`, async ({ pages }, term: string) => {
  await expect(pages.homePage.page).toHaveTitle(new RegExp(term, "i"));
});

When(`The user applies brand filter {string}`, async ({ pages }, brand: string) => {
  await pages.searchResultsPage.applyBrandFilter(brand);
});

When(`The user sorts results by {string}`, async ({ pages }, sortText: string) => {
  await pages.searchResultsPage.sortBy(sortText);
});

Then(`The first result should mention {string}`, async ({ pages }, text: string) => {
  await pages.searchResultsPage.firstResultTitleText(text);
});
