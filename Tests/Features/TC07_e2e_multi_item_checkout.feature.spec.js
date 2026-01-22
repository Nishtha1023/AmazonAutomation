// Generated from: Features\TC07_e2e_multi_item_checkout.feature
import { test } from "../../Fixtures/fixtures.ts";

test.describe('End-to-end multi-item checkout (guest)', () => {

  test.beforeEach('Background', async ({ Given, pages }, testInfo) => { if (testInfo.error) return;
    await Given('The user is on the Amazon home page', null, { pages }); 
  });
  
  test('The user adds <products> and proceeds to checkout', { tag: ['@E2E', '@MultiItemCheckout'] }, async ({ When, Then, And, pages }) => { 
    await When('The user searches and adds  the following products to the cart:', {"dataTable":{"rows":[{"cells":[{"value":"products"},{"value":"index"}]},{"cells":[{"value":"notebook"},{"value":"1"}]},{"cells":[{"value":"pen"},{"value":"1"}]}]}}, { pages }); 
    await And('The user goes to the cart', null, { pages }); 
    await Then('The cart should show 2 items', null, { pages }); 
    await When('The user proceeds to checkout', null, { pages }); 
    await Then('The user should see the Amazon Sign In page', null, { pages }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('Features\\TC07_e2e_multi_item_checkout.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":8,"tags":["@E2E","@MultiItemCheckout"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given The user is on the Amazon home page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When The user searches and adds  the following products to the cart:","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And The user goes to the cart","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then The cart should show 2 items","stepMatchArguments":[{"group":{"start":21,"value":"2","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":14,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When The user proceeds to checkout","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Then The user should see the Amazon Sign In page","stepMatchArguments":[]}]},
]; // bdd-data-end