@Checkout
Feature: Checkout sign-in redirect
  As a guest
  The user wants to proceed to checkout
  So that they are asked to sign in

  Background:
    Given The user is on the Amazon home page

  Scenario: The user proceeds to checkout and sees the sign-in page
    When The user searches for "pen"
    And The user opens the first search result
    And The user adds the item to the cart
    And The user goes to the cart
    And The user proceeds to checkout
    Then The user should see the Amazon Sign In page
