import { personalSiteUsingAI as usingAI } from '../../../../models/cypress/personal-site-using-ai';

const EXAMPLE_IDS = ['edge-cases', 'test-isolation', 'behaviour-not-copy'];

beforeEach(() => {
  cy.visit('/using-ai');
});

describe('Page Structure', function () {
  it('User can see the page title', () => {
    cy.title().should('match', /how i use ai/i);
  });

  it('User can see the page heading', () => {
    cy.get(usingAI.heading)
      .should('be.visible')
      .invoke('text')
      .should('match', /how i use ai/i);
  });

  it('User can see all major sections', () => {
    cy.get(usingAI.headerSection).should('be.visible');
    cy.get(usingAI.byHandSection).should('be.visible');
    cy.get(usingAI.reviewSection).should('be.visible');
    cy.get(usingAI.reviewQuestions).should('be.visible');
    cy.get(usingAI.examplesSection).should('be.visible');
  });
});

describe('Examples', function () {
  it('User can see the code for each example', () => {
    EXAMPLE_IDS.forEach(id => {
      cy.get(usingAI.exampleCode(id)).should('be.visible').invoke('text').should('not.be.empty');
    });
  });

  // Cypress cannot follow a new tab, so the link attributes are checked instead of clicking
  it('Each example links to its code on GitHub in a new tab', () => {
    EXAMPLE_IDS.forEach(id => {
      cy.get(usingAI.exampleGithubLink(id)).should('be.visible').and('have.attr', 'target', '_blank');
      cy.get(usingAI.exampleGithubLink(id))
        .invoke('attr', 'href')
        .should('match', /github\.com\/sarahncrowe\/sample-automation\/blob\//);
      cy.get(usingAI.exampleGithubLink(id))
        .invoke('attr', 'rel')
        .should('match', /noopener/);
    });
  });
});

describe('Links', function () {
  it('User can navigate back to the home page', () => {
    cy.get(usingAI.backToHomeLink).click();
    cy.location('pathname').should('eq', '/');
  });

  it('User can navigate to the projects page from the introduction', () => {
    cy.get(usingAI.introProjectsLink).click();
    cy.location('pathname').should('eq', '/projects');
  });

  it('User can navigate to the projects page from the examples section', () => {
    cy.get(usingAI.examplesProjectsLink).click();
    cy.location('pathname').should('eq', '/projects');
  });

  it('User can navigate to the projects page from the button at the end of the page', () => {
    cy.get(usingAI.projectsButton).click();
    cy.location('pathname').should('eq', '/projects');
  });

  it('User can open the GitHub repository in a new tab', () => {
    cy.get(usingAI.examplesGithubLink).should('be.visible').and('have.attr', 'target', '_blank');
    cy.get(usingAI.examplesGithubLink).should('have.attr', 'href', 'https://github.com/sarahncrowe/sample-automation');
    cy.get(usingAI.examplesGithubLink)
      .invoke('attr', 'rel')
      .should('match', /noopener/);
  });
});
