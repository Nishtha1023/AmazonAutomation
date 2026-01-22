// Generated from: Features\TC01_search.feature
import { test } from "../../Fixtures/fixtures.ts";

test.describe('Product search', () => {

  test.beforeEach('Background', async ({ Given, pages }, testInfo) => { if (testInfo.error) return;
    await Given('The user is on the Amazon home page', null, { pages }); 
  });
  
  test.describe('The user searches for "<product>" and sees results', () => {

    test('The user searches for "wireless headphones" and sees results', { tag: ['@Search'] }, async ({ When, Then, And, pages }) => { 
      await When('The user searches for "wireless headphones"', null, { pages }); 
      await Then('The user should see at least 1 search result', null, { pages }); 
      await And('The page title should contain "wireless headphones"', null, { pages }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('Features\\TC01_search.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":12,"pickleLine":17,"tags":["@Search"],"steps":[{"pwStepLine":7,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Given The user is on the Amazon home page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When The user searches for \"wireless headphones\"","stepMatchArguments":[{"group":{"start":22,"value":"\"wireless headphones\"","children":[{"start":23,"value":"wireless headphones","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then The user should see at least 1 search result","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"And The page title should contain \"wireless headphones\"","stepMatchArguments":[{"group":{"start":30,"value":"\"wireless headphones\"","children":[{"start":31,"value":"wireless headphones","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end