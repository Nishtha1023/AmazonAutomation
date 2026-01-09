import { Then, When } from "Fixtures/fixtures";

Then(`The user should see the Amazon Sign In page`, async ({ pages }) => {
  await pages.signInPage.isVisibleAndValid();
});
