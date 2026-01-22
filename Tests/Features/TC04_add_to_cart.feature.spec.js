// Generated from: Features\TC04_add_to_cart.feature
import { test } from "../../Fixtures/fixtures.ts";

test.describe('Add to cart', () => {

  test.beforeEach('Background', async ({ Given, pages }, testInfo) => { if (testInfo.error) return;
    await Given('The user is on the Amazon home page', null, { pages }); 
  });
  
  test.describe('The user adds a product to the cart from the search result at index "<index>"', () => {

    test('The user adds a product to the cart from the search result at index "1"', { tag: ['@AddtoCart'] }, async ({ When, Then, And, pages }) => { 
      await When('The user searches for "toothbrush"', null, { pages }); 
      await And('The user opens the search result at index "1"', null, { pages }); 
      await And('The user adds the item to the cart', null, { pages }); 
      await Then('The cart count should increase by 1', null, { pages }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('Features\\TC04_add_to_cart.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":12,"pickleLine":18,"tags":["@AddtoCart"],"steps":[{"pwStepLine":7,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Given The user is on the Amazon home page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When The user searches for \"toothbrush\"","stepMatchArguments":[{"group":{"start":22,"value":"\"toothbrush\"","children":[{"start":23,"value":"toothbrush","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"And The user opens the search result at index \"1\"","stepMatchArguments":[{"group":{"start":42,"value":"\"1\"","children":[{"start":43,"value":"1","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And The user adds the item to the cart","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then The cart count should increase by 1","stepMatchArguments":[{"group":{"start":34,"value":"1","children":[]},"parameterTypeName":"int"}]}]},
]; // bdd-data-end