Feature: Position recruitment workflow

  As a recruiter
  I want to manage candidates through the recruitment phases of a position
  So that I can track and advance candidates in the hiring process

  Background:
    Given a position exists with recruitment phases and assigned candidates

  Scenario: Position page loads successfully
    When I open the Position page
    Then the position title should be displayed
    And the recruitment phases should be visible

  Scenario: Candidates appear in the correct recruitment phase
    When I open the Position page
    Then each candidate should appear in their assigned recruitment phase

  Scenario: Candidate details can be viewed
    When I open the Position page
    And I select a candidate
    Then the candidate details panel should open
    And the candidate information should be displayed

  Scenario: Candidate can be moved to another recruitment phase
    When I open the Position page
    And I move a candidate to a different recruitment phase
    Then the candidate should appear in the new recruitment phase

  Scenario: Candidate phase change is sent to the backend
    When I open the Position page
    And I move a candidate to a different recruitment phase
    Then the candidate phase update should be sent to the backend
