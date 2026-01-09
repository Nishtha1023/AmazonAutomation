import { Then, When } from "Fixtures/fixtures";
import { expect } from "@playwright/test";

When(`The user changes the quantity to 2`, async ({ pages }) => {
  await pages.cartPage.changeQuantity();
});

Then(`The cart should show quantity 2`, async ({ pages }) => {
  await pages.cartPage.validateQuantity();
});

When(`The user removes the item from the cart`, async ({ pages }) => {
  await pages.cartPage.removeItem();
});

Then(`The cart should show 0 items`, async ({ pages }) => {
  const count = await pages.productPage.getCartCount();
  expect(count).toBe("0");
});

Then("The cart count should increase by {int}", async ({ pages }, count: number) => {
  const current = await pages.productPage.getCartCount();
  expect(Number(current)).toBe(Number(pages.scenarioContext.getString("previousCount")) + count);
});

When(`The user proceeds to checkout`, async ({ pages }) => {
  await pages.cartPage.proceedToCheckout();
});
