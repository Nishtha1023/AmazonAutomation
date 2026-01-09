// Generated from: Features\TC06_checkout_signin_redirect.feature
import { test } from "../../Fixtures/fixtures.ts";

test.describe('Checkout sign-in redirect', () => {

  test.beforeEach('Background', async ({ Given, pages }, testInfo) => { if (testInfo.error) return;
    await Given('The user is on the Amazon home page', null, { pages }); 
  });
  
  test('The user proceeds to checkout and sees the sign-in page', { tag: ['@Checkout'] }, async ({ When, Then, And, pages }) => { 
    await When('The user searches for "pen"', null, { pages }); 
    await And('The user opens the first search result', null, { pages }); 
    await And('The user adds the item to the cart', null, { pages }); 
    await And('The user goes to the cart', null, { pages }); 
    await And('The user proceeds to checkout', null, { pages }); 
    await Then('The user should see the Amazon Sign In page', null, { pages }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('Features\\TC06_checkout_signin_redirect.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":10,"tags":["@Checkout"],"steps":[{"pwStepLine":7,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Given The user is on the Amazon home page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When The user searches for \"pen\"","stepMatchArguments":[{"group":{"start":22,"value":"\"pen\"","children":[{"start":23,"value":"pen","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"And The user opens the first search result","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And The user adds the item to the cart","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"And The user goes to the cart","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"And The user proceeds to checkout","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Then The user should see the Amazon Sign In page","stepMatchArguments":[]}]},
]; // bdd-data-end