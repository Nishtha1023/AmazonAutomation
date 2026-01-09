import { Then, When } from "Fixtures/fixtures";
import { expect } from "@playwright/test";

When(`The user adds the item to the cart`, async ({ pages }) => {
  await pages.productPage.addToCart();
});

When(`The user goes to the cart`, async ({ pages }) => {
  await pages.productPage.openCart();
  await pages.cartPage.waitForCart();
});

Then("The product title should be visible", async ({ pages }) => {
  await pages.productPage.titleVisible();
});

Then(`The price should be visible`, async ({ pages }) => {
  await pages.productPage.priceVisible();
});

// Then(`The availability status should be visible`, async ({ pages }) => {
//   await pages.productPage.availabilityVisible();
// });
