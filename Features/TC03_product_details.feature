@ProductDetails
Feature: Product details validation
  As a shopper
  The user wants to view product details
  So that they know the product information before buying

  Background:
    Given The user is on the Amazon home page

  Scenario Outline: The user opens the search result at index "<index>" for "<product>"
    When The user searches for "<product>"
    And The user opens the search result at index "<index>"
    Then The product title should be visible
    And The price should be visible
    # And The availability status should be visible

  Examples:
    | product         | index |
    | gaming mouse | 1     |
