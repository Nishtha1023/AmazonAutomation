@Checkout
Feature: Checkout sign-in redirect
  As a guest
  The user wants to proceed to checkout
  So that they are asked to sign in

  Background:
    Given The user is on the Amazon home page

  Scenario Outline: The user proceeds to checkout and sees the sign-in page for "<product>"
    When The user searches for "<product>"
    And The user opens the search result at index "<index>"
    And The user adds the item to the cart
    And The user goes to the cart
    And The user proceeds to checkout
    Then The user should see the Amazon Sign In page

  Examples:
    | product | index |
    | pen  | 1     |
