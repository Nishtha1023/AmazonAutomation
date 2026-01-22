import { Then } from "Fixtures/fixtures";

Then(`The product title should be visible`, async ({ pages }) => {
  await pages.productPage.titleVisible();
});

Then(`The price should be visible`, async ({ pages }) => {
  await pages.productPage.priceVisible();
});

// Then(`The availability status should be visible`, async ({ pages }) => {
//   await pages.productPage.availabilityVisible();
// });

