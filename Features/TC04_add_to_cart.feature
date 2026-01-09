
@AddtoCart
Feature: Add to cart
  As a shopper
  The user wants to add items to their cart
  So that they can purchase later

  Background:
    Given The user is on the Amazon home page

  Scenario: The user adds a product to the cart from the product details page
    When The user searches for "toothbrush"
    And The user opens the first search result
    And The user adds the item to the cart
    Then The cart count should increase by 1
