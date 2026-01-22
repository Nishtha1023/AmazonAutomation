// Generated from: Features\TC02_filter_and_sort.feature
import { test } from "../../Fixtures/fixtures.ts";

test.describe('Filter and sort results', () => {

  test.beforeEach('Background', async ({ Given, pages }, testInfo) => { if (testInfo.error) return;
    await Given('The user is on the Amazon home page', null, { pages }); 
  });
  
  test.describe('The user filters by brand and sorts by price', () => {

    test('Example #1', { tag: ['@FilterandSort'] }, async ({ When, Then, And, pages }) => { 
      await When('The user searches for "laptop"', null, { pages }); 
      await And('The user applies brand filter "HP"', null, { pages }); 
      await And('The user sorts results by "Price: Low to High"', null, { pages }); 
      await Then('The first result should mention "HP"', null, { pages }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('Features\\TC02_filter_and_sort.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":12,"pickleLine":18,"tags":["@FilterandSort"],"steps":[{"pwStepLine":7,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Given The user is on the Amazon home page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When The user searches for \"laptop\"","stepMatchArguments":[{"group":{"start":22,"value":"\"laptop\"","children":[{"start":23,"value":"laptop","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"And The user applies brand filter \"HP\"","stepMatchArguments":[{"group":{"start":30,"value":"\"HP\"","children":[{"start":31,"value":"HP","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And The user sorts results by \"Price: Low to High\"","stepMatchArguments":[{"group":{"start":26,"value":"\"Price: Low to High\"","children":[{"start":27,"value":"Price: Low to High","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then The first result should mention \"HP\"","stepMatchArguments":[{"group":{"start":32,"value":"\"HP\"","children":[{"start":33,"value":"HP","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end