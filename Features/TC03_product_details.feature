
@ProductDetails
Feature: Product details validation
  As a shopper
  The user wants to view product details
  So that they know the product information before buying

  Background:
    Given The user is on the Amazon home page

  Scenario: The user opens the first search result and verifies details
    When The user searches for "gaming mouse"
    And The user opens the first search result
    Then The product title should be visible        
    And The price should be visible
    # And The availability status should be visible
