@Search
Feature: Product search
  As a shopper
  The user wants to search for products
  So that they can see matching results

  Background:
    Given The user is on the Amazon home page

  Scenario: The user searches for "wireless headphones" and sees results
    When The user searches for "wireless headphones"
    Then The user should see at least 1 search result
    And The page title should contain "wireless headphones"
