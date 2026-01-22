@Search
Feature: Product search
  As a shopper
  The user wants to search for products
  So that they can see matching results

  Background:
    Given The user is on the Amazon home page

  Scenario Outline: The user searches for "<product>" and sees results
    When The user searches for "<product>"
    Then The user should see at least 1 search result
    And The page title should contain "<product>"

  Examples:
    | product                |
    | wireless headphones |
