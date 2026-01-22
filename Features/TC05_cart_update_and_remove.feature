@CartUpdate
Feature: Cart update and remove
  As a shopper
  The user wants to modify items in the cart
  So that they can control their order

  Background:
    Given The user is on the Amazon home page

  Scenario Outline: The user updates quantity and removes item from the cart "<product>"
    When The user searches for "<product>"
    And The user opens the search result at index "<index>"
    And The user adds the item to the cart
    And The user goes to the cart
    And The user changes the quantity to 2
    Then The cart should show quantity 2
    When The user removes the item from the cart
    Then The cart should show <finalCount> items

  Examples:
    | product     | index | finalCount |
    | notebook | 1     | 0          |
