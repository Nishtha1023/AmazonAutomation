@AddtoCart
Feature: Add to cart
  As a shopper
  The user wants to add items to their cart
  So that they can purchase later

  Background:
    Given The user is on the Amazon home page

  Scenario Outline: The user adds a product to the cart from the search result at index "<index>"
    When The user searches for "<product>"
    And The user opens the search result at index "<index>"
    And The user adds the item to the cart
    Then The cart count should increase by <count>

  Examples:
    | product       | index | count |
    | toothbrush | 1     | 1     |

