// Generated from: Features\TC05_cart_update_and_remove.feature
import { test } from "../../Fixtures/fixtures.ts";

test.describe('Cart update and remove', () => {

  test.beforeEach('Background', async ({ Given, pages }, testInfo) => { if (testInfo.error) return;
    await Given('The user is on the Amazon home page', null, { pages }); 
  });
  
  test('The user updates quantity and removes item from the cart', { tag: ['@CartUpdate'] }, async ({ When, Then, And, pages }) => { 
    await When('The user searches for "notebook"', null, { pages }); 
    await And('The user opens the first search result', null, { pages }); 
    await And('The user adds the item to the cart', null, { pages }); 
    await And('The user goes to the cart', null, { pages }); 
    await And('The user changes the quantity to 2', null, { pages }); 
    await Then('The cart should show quantity 2', null, { pages }); 
    await When('The user removes the item from the cart', null, { pages }); 
    await Then('The cart should show 0 items', null, { pages }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('Features\\TC05_cart_update_and_remove.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":11,"tags":["@CartUpdate"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given The user is on the Amazon home page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When The user searches for \"notebook\"","stepMatchArguments":[{"group":{"start":22,"value":"\"notebook\"","children":[{"start":23,"value":"notebook","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And The user opens the first search result","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"And The user adds the item to the cart","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"And The user goes to the cart","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"And The user changes the quantity to 2","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then The cart should show quantity 2","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"When The user removes the item from the cart","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"Then The cart should show 0 items","stepMatchArguments":[]}]},
]; // bdd-data-end