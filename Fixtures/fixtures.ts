import { test as base, createBdd } from "playwright-bdd";
import { Pages } from "../Pages/Pages";

type CustomFixtures = {
  pages: Pages;
};

export const test = base.extend<CustomFixtures>({
  pages: async ({ page }, use) => {
    const pages = new Pages(page);
    await use(pages);
  },
});

export const { Given, When, Then, Before, After } = createBdd(test);
 