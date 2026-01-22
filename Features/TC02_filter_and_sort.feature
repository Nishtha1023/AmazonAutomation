@FilterandSort
Feature: Filter and sort results
  As a shopper
  The user wants to filter and sort search results
  So that they can find relevant products easily

  Background:
    Given The user is on the Amazon home page

  Scenario Outline: The user filters by brand and sorts by price
    When The user searches for "<product>"
    And The user applies brand filter "<brand>"
    And The user sorts results by "<sort>"
    Then The first result should mention "<expectedTitle>"

  Examples:
    | product   | brand | sort               | expectedTitle |
    | laptop | HP    | Price: Low to High | HP            |

