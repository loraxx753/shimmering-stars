Feature: Home explore tiles point at chart and learning paths
  Jira: SS-30

  Scenario: IndexPage features grid links into the product
    Given a visitor is on /
    When the explore tiles are visible
    Then a start-here tile links to /reading for generating a chart
    And tiles link to /signs, /houses, /readings, and /sessions
    And share-in-a-scan explains chart QR codes
