import { personalSiteHome as home } from '../../../../models/cypress/personal-site-home';

beforeEach(() => {
  cy.visit('/');
});

describe('Page Structure', function () {
  it('User can see the page title', () => {
    cy.title().should('match', /sarah\s*crowe/i);
  });

  it('User can see all major sections', () => {
    cy.get(home.heroSection).should('be.visible');
    cy.get(home.aboutSection).should('be.visible');
    cy.get(home.experienceSection).should('be.visible');
    cy.get(home.skillsSection).should('be.visible');
    cy.get(home.contactSection).should('be.visible');
  });
});

describe('Navigation', function () {
  it('User can see the navigation bar', () => {
    cy.get(home.nav).should('be.visible');
    cy.get(home.navBrand).should('be.visible');
    cy.get(home.navLinks).first().should('be.visible');
  });

  it('User can navigate to page sections', () => {
    // About is last because it starts right at the bottom edge of the screen; in this order every link has to scroll
    const navSections = [
      { linkName: 'Experience & Skills', sectionId: '#experience' },
      { linkName: 'Contact', sectionId: '#contact' },
      { linkName: 'About', sectionId: '#about-detail' },
    ];

    navSections.forEach(({ linkName, sectionId }) => {
      cy.get(home.navLinks).contains(linkName).click();
      // 'be.visible' also passes for sections that are scrolled off screen, so check the position instead
      // (the default Cypress screen is 660px tall)
      cy.get(sectionId).should($section => {
        expect($section[0].getBoundingClientRect().top).to.be.within(-1, 659);
      });
    });
  });

  it('User can navigate to the Using AI page', () => {
    cy.get(home.usingAINavLink).click();
    cy.location('pathname').should('eq', '/using-ai');
  });

  it('User can navigate to the projects page', () => {
    cy.get(home.projectsNavLink).click();
    cy.location('pathname').should('eq', '/projects');
  });
});

describe('Mobile Menu', function () {
  // Cypress resets the viewport to its default size before each test
  beforeEach(() => {
    cy.viewport(390, 844);
  });

  it('User can open the mobile menu', () => {
    cy.get(home.mobileMenu).should('not.be.visible');
    cy.get(home.mobileMenuToggle).click();
    cy.get(home.mobileMenu).should('be.visible');
  });

  it('User can navigate to page sections', () => {
    // About is last because it starts right at the bottom edge of the screen; in this order every link has to scroll
    const navSections = [
      { linkId: 'experience', sectionId: '#experience' },
      { linkId: 'contact', sectionId: '#contact' },
      { linkId: 'about', sectionId: '#about-detail' },
    ];

    navSections.forEach(({ linkId, sectionId }) => {
      cy.get(home.mobileMenuToggle).click();
      cy.get(home.mobileNavLink(linkId)).click();
      cy.get(home.mobileMenu).should('not.be.visible');
      // 'be.visible' also passes for sections that are scrolled off screen, so check the position instead
      cy.get(sectionId).should($section => {
        expect($section[0].getBoundingClientRect().top).to.be.within(-1, 843);
      });
    });
  });

  it('User can navigate to the Using AI page', () => {
    cy.get(home.mobileMenuToggle).click();
    cy.get(home.mobileNavLink('using-ai')).click();
    cy.location('pathname').should('eq', '/using-ai');
  });

  it('User can navigate to the projects page', () => {
    cy.get(home.mobileMenuToggle).click();
    cy.get(home.mobileNavLink('projects')).click();
    cy.location('pathname').should('eq', '/projects');
  });
});

describe('Content', function () {
  it('User can read the hero introduction', () => {
    cy.get(home.heroSection).should('be.visible');
    cy.get(home.heroHeading).should('be.visible').and('not.be.empty');
  });

  it('User can read the about section', () => {
    cy.get(home.aboutSection).should('be.visible');
    cy.get(home.aboutText).should('be.visible').and('not.be.empty');
  });

  it('User can see all images', () => {
    cy.get(home.images).each($img => {
      cy.wrap($img).should('have.prop', 'naturalWidth').and('be.greaterThan', 0);
    });
  });
});

describe('Experience', function () {
  it('Experience card grid is visible with all cards', () => {
    cy.get(home.experienceList).should('be.visible');
    cy.get(home.experienceCards).should('have.length.greaterThan', 0);
    cy.get(home.experienceCards).each($card => {
      cy.wrap($card).should('be.visible');
    });
  });

  describe('when the first experience card is open', function () {
    beforeEach(() => {
      cy.get(home.experienceCard(0)).click();
      cy.get(home.experienceModal).should('be.visible');
    });

    it('The modal displays content', () => {
      cy.get(home.modalTitle).should('not.be.empty');
      cy.get(home.modalDescription).should('not.be.empty');
    });

    it('The modal closes when X button is clicked', () => {
      cy.get(home.modalClose).click();
      cy.get(home.experienceModal).should('not.exist');
    });

    it('The modal closes when Escape key is pressed', () => {
      cy.get('body').type('{esc}');
      cy.get(home.experienceModal).should('not.exist');
    });

    it('The previous arrow is not shown', () => {
      cy.get(home.modalPrev).should('not.exist');
    });

    it('The next arrow is shown', () => {
      cy.get(home.modalNext).should('be.visible');
    });

    it('Clicking next arrow navigates to the next card', () => {
      cy.get(home.modalTitle)
        .invoke('text')
        .then(firstTitle => {
          cy.get(home.modalNext).click();
          cy.get(home.modalTitle).should('not.have.text', firstTitle);
          cy.get(home.modalPrev).should('be.visible');
        });
    });

    it('ArrowRight key navigates to the next card', () => {
      cy.get(home.modalTitle)
        .invoke('text')
        .then(firstTitle => {
          cy.get('body').type('{rightarrow}');
          cy.get(home.modalTitle).should('not.have.text', firstTitle);
        });
    });

    it('Company name links to LinkedIn profile and shows the LinkedIn icon', () => {
      cy.get(home.modalCompany)
        .invoke('attr', 'href')
        .should('match', /linkedin\.com/i);
      cy.get(home.modalCompany).find('svg').should('be.visible');
    });
  });

  describe('when the last experience card is open', function () {
    beforeEach(() => {
      cy.get(home.experienceCards).last().click();
      cy.get(home.experienceModal).should('be.visible');
    });

    it('The next arrow is not shown', () => {
      cy.get(home.modalNext).should('not.exist');
    });

    it('The previous arrow is shown', () => {
      cy.get(home.modalPrev).should('be.visible');
    });

    it('Clicking previous arrow navigates to the previous card', () => {
      cy.get(home.modalTitle)
        .invoke('text')
        .then(lastTitle => {
          cy.get(home.modalPrev).click();
          cy.get(home.modalTitle).should('not.have.text', lastTitle);
          cy.get(home.modalNext).should('be.visible');
        });
    });
  });

  it('ArrowLeft key navigates to the previous card', () => {
    cy.get(home.experienceCard(1)).click();
    cy.get(home.experienceModal).should('be.visible');
    cy.get(home.modalTitle)
      .invoke('text')
      .then(secondTitle => {
        cy.get('body').type('{leftarrow}');
        cy.get(home.modalTitle).should('not.have.text', secondTitle);
        cy.get(home.modalPrev).should('not.exist');
      });
  });
});

describe('Skills', function () {
  it('Skill pills link to the matching website', () => {
    const expectedLinks = [
      { skill: 'Playwright', href: 'https://playwright.dev' },
      { skill: 'TypeScript', href: 'https://www.typescriptlang.org' },
      { skill: 'Docker', href: 'https://www.docker.com' },
      { skill: 'Postman', href: 'https://www.postman.com' },
      { skill: 'Braintrust', href: 'https://www.braintrust.dev' },
      { skill: 'Datadog', href: 'https://www.datadoghq.com' },
      { skill: 'Sentry', href: 'https://sentry.io' },
      { skill: 'Metabase', href: 'https://www.metabase.com' },
    ];

    expectedLinks.forEach(({ skill, href }) => {
      cy.contains(home.skillLinks, skill).should('have.attr', 'href', href);
    });
  });

  // Cypress cannot follow a new tab, so the link attributes are checked instead of clicking
  it('Linked skill pills are labelled as opening in a new tab', () => {
    cy.get(home.skillLinks).should('have.length.greaterThan', 0);
    cy.get(home.skillLinks).each($link => {
      cy.wrap($link)
        .invoke('attr', 'href')
        .should('match', /^https:\/\//);
      cy.wrap($link).should('have.attr', 'target', '_blank');
      cy.wrap($link)
        .invoke('attr', 'rel')
        .should('match', /noopener/);
      cy.wrap($link).should('have.attr', 'aria-label', `${$link.text()} (opens in new tab)`);
    });
  });

  it('Practices skill pills are not links', () => {
    cy.get(home.practicesSkills).find(home.skillTags).should('have.length.greaterThan', 0);
    cy.get(home.practicesSkills).find('a').should('not.exist');
  });
});

describe('Dark Mode', function () {
  beforeEach(() => {
    cy.window().then(win => win.localStorage.setItem('theme', 'light'));
    cy.reload();
  });

  it('Dark mode toggle is visible in the navbar', () => {
    cy.get(home.darkModeToggle).should('be.visible');
  });

  it('User can toggle dark mode on and off', () => {
    cy.get('html').should('not.have.class', 'dark');
    cy.get(home.darkModeToggle).find('svg[data-icon="moon"]').should('exist');
    cy.get(home.darkModeToggle).click();
    cy.get('html').should('have.class', 'dark');
    cy.get(home.darkModeToggle).should('have.attr', 'aria-pressed', 'true');
    cy.get(home.darkModeToggle).find('svg[data-icon="sun"]').should('exist');
    cy.get(home.darkModeToggle).click();
    cy.get('html').should('not.have.class', 'dark');
    cy.get(home.darkModeToggle).should('have.attr', 'aria-pressed', 'false');
    cy.get(home.darkModeToggle).find('svg[data-icon="moon"]').should('exist');
  });

  it('Dark mode preference is saved to localStorage', () => {
    cy.get(home.darkModeToggle).click();
    cy.window().its('localStorage').invoke('getItem', 'theme').should('eq', 'dark');
  });
});

describe('Links & Contact', function () {
  it('User can navigate to GitHub profile', () => {
    cy.get(home.githubLink)
      .invoke('attr', 'href')
      .should('match', /github\.com\/sarahncrowe/i);
  });

  it('User can navigate to LinkedIn profile', () => {
    cy.get(home.linkedinLink)
      .invoke('attr', 'href')
      .should('match', /linkedin\.com\/in\//i);
  });

  it('User can find contact information', () => {
    cy.get(home.contactEmail).should('be.visible');
    cy.get(home.contactEmail).invoke('attr', 'href').should('eq', 'mailto:contact@sarahncrowe.com');
    cy.get(home.contactEmail).should('have.attr', 'aria-label', 'Email contact@sarahncrowe.com');
  });

  it('User can open external links in a new tab', () => {
    cy.get('a[href^="http"]:not([href*="sarahncrowe.com"])').should('have.length.greaterThan', 0);
    cy.get('a[href^="http"]:not([href*="sarahncrowe.com"])').each($link => {
      cy.wrap($link).should('have.attr', 'target', '_blank');
      cy.wrap($link)
        .invoke('attr', 'rel')
        .should('match', /noopener/);
    });
  });
});
