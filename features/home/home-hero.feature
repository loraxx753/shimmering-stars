Feature: Home hero states the Shimmering Stars brand
  Jira: SS-30

  Scenario: IndexPage hero shows brand, promise, and CTAs
    Given a visitor opens /
    When the IndexPage hero loads
    Then Shimmering Stars is the hero-level brand signal
    And one short supporting sentence invites a birth chart with real astronomy
    And a CTA group offers Get your birth chart and Explore the signs
    And Main navigation is available
