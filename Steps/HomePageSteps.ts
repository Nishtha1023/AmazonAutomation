import { expect } from '@playwright/test';
import { Given, Then, When } from 'Fixtures/fixtures';


Given(`The user is on the Amazon home page`, async ({ pages }) => {
  await pages.homePage.gotoHome();
});


When(`The user searches for {string}`, async ({ pages }, term: string) => {
  await pages.homePage.search(term);
  await pages.searchResultsPage.waitForResults();
});