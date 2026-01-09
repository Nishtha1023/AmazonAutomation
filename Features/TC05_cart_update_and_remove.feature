
@CartUpdate
Feature: Cart update and remove
  As a shopper
  The user wants to modify items in the cart
  So that they can control their order

  Background:
    Given The user is on the Amazon home page

  Scenario: The user updates quantity and removes item from the cart
    When The user searches for "notebook"
    And The user opens the first search result
    And The user adds the item to the cart
    And The user goes to the cart
    And The user changes the quantity to 2
    Then The cart should show quantity 2
    When The user removes the item from the cart
    Then The cart should show 0 items
