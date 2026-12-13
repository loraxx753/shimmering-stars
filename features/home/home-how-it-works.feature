Feature: Home how-it-works explains three steps
  Jira: SS-30

  Scenario: IndexPage shows three steps to a chart
    Given a visitor is on /
    When the how-it-works section loads
    Then the heading is Three steps to your stars
    And three steps cover birth moment, sky calculation, and explore/save/share
    And a Begin my reading CTA links to /reading
