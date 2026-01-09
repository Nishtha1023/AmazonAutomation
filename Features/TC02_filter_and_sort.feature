
@FilterandSort
Feature: Filter and sort results
  As a shopper
  The user wants to filter and sort search results
  So that they can find relevant products easily

  Background:
    Given The user is on the Amazon home page

  Scenario: The user filters by brand and sorts by price ascending
    When The user searches for "laptop"
    And The user applies brand filter "HP"
    And The user sorts results by "Price: Low to High"
    Then The first result should mention "HP"
