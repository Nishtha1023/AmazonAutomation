// Generated from: Features\TC03_product_details.feature
import { test } from "../../Fixtures/fixtures.ts";

test.describe('Product details validation', () => {

  test.beforeEach('Background', async ({ Given, pages }, testInfo) => { if (testInfo.error) return;
    await Given('The user is on the Amazon home page', null, { pages }); 
  });
  
  test.describe('The user opens the search result at index "<index>" for "<product>"', () => {

    test('The user opens the search result at index "1" for "gaming mouse"', { tag: ['@ProductDetails'] }, async ({ When, Then, And, pages }) => { 
      await When('The user searches for "gaming mouse"', null, { pages }); 
      await And('The user opens the search result at index "1"', null, { pages }); 
      await Then('The product title should be visible', null, { pages }); 
      await And('The price should be visible', null, { pages }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('Features\\TC03_product_details.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":12,"pickleLine":19,"tags":["@ProductDetails"],"steps":[{"pwStepLine":7,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Given The user is on the Amazon home page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When The user searches for \"gaming mouse\"","stepMatchArguments":[{"group":{"start":22,"value":"\"gaming mouse\"","children":[{"start":23,"value":"gaming mouse","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"And The user opens the search result at index \"1\"","stepMatchArguments":[{"group":{"start":42,"value":"\"1\"","children":[{"start":43,"value":"1","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then The product title should be visible","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"And The price should be visible","stepMatchArguments":[]}]},
]; // bdd-data-end