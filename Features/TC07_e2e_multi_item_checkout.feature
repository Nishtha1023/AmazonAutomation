
@E2E @MultiItemCheckout
Feature: End-to-end multi-item checkout (guest)

  Background:
    Given The user is on the Amazon home page

  Scenario: The user adds <products> and proceeds to checkout
    When The user searches and adds  the following products to the cart:
      | products   | index |
      | notebook | 1     |
      | pen      | 1     |
    And The user goes to the cart
    Then The cart should show 2 items
    When The user proceeds to checkout
    Then The user should see the Amazon Sign In page
