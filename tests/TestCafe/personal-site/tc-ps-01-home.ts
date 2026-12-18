import { ClientFunction, Selector } from 'testcafe';
import { personalSiteHome as home } from '../../../models/testcafe/personal-site-home';

const setTheme = ClientFunction(theme => localStorage.setItem('theme', theme));
const getTheme = ClientFunction(() => localStorage.getItem('theme'));
const getHtmlClass = ClientFunction(() => document.documentElement.className);

const BASE_URL = process.env.BASE_URL || 'https://sarahncrowe.com';

const getTitle = ClientFunction(() => document.title);
const getPath = ClientFunction(() => document.location.pathname);

fixture`Personal Site - Home`.page(BASE_URL);

// Page Structure

test('Page title contains "sarah crowe"', async t => {
  const title = await getTitle();
  await t.expect(title.toLowerCase()).contains('sarah crowe');
});

test('All major sections are visible', async t => {
  await t
    .expect(home.heroSection.visible)
    .ok()
    .expect(home.aboutSection.visible)
    .ok()
    .expect(home.experienceSection.visible)
    .ok()
    .expect(home.skillsSection.visible)
    .ok()
    .expect(home.contactSection.visible)
    .ok();
});

// Navigation

test('Nav bar is visible', async t => {
  await t.expect(home.nav.visible).ok().expect(home.navBrand.visible).ok();
});

test('Nav links navigate to page sections', async t => {
  // About is last because it starts right at the bottom edge of the screen; in this order every link has to scroll
  const navSections = [
    { linkName: 'Experience & Skills', sectionId: '#experience' },
    { linkName: 'Contact', sectionId: '#contact' },
    { linkName: 'About', sectionId: '#about-detail' },
  ];

  for (const { linkName, sectionId } of navSections) {
    await t.click(home.navLinks.withExactText(linkName));
    // 'visible' also passes for sections that are scrolled off screen, so check the position instead
    // (the headless TestCafe window is 800px tall)
    await t.expect(Selector(sectionId).getBoundingClientRectProperty('top')).within(-1, 799);
  }
});

test('Using AI link navigates to the Using AI page', async t => {
  await t.click(home.usingAINavLink).expect(getPath()).eql('/using-ai');
});

test('Sample Work link navigates to the projects page', async t => {
  await t.click(home.projectsNavLink).expect(getPath()).eql('/projects');
});

// Content

test('Hero heading is visible and non-empty', async t => {
  await t.expect(home.heroHeading.visible).ok().expect(home.heroHeading.innerText).notEql('');
});

test('About section text is visible and non-empty', async t => {
  await t.expect(home.aboutText.visible).ok().expect(home.aboutText.innerText).notEql('');
});

// Experience

async function openFirstCard(t: TestController) {
  await t.click(home.experienceCard(0)).expect(home.experienceModal.visible).ok();
}

async function openLastCard(t: TestController) {
  const cardCount = await Selector('[data-testid^="experience-card-"]').count;
  await t
    .click(home.experienceCard(cardCount - 1))
    .expect(home.experienceModal.visible)
    .ok();
}

test('Experience card grid is visible', async t => {
  await t.expect(home.experienceList.visible).ok().expect(home.experienceCard(0).visible).ok();
});

// when the first experience card is open

test('The modal displays content', async t => {
  await openFirstCard(t);
  await t.expect(home.modalTitle.innerText).notEql('');
});

test('The modal closes when X button is clicked', async t => {
  await openFirstCard(t);
  await t.click(home.modalClose).expect(home.experienceModal.exists).notOk();
});

test('The modal closes when Escape key is pressed', async t => {
  await openFirstCard(t);
  await t.pressKey('esc').expect(home.experienceModal.exists).notOk();
});

test('The previous arrow is not shown', async t => {
  await openFirstCard(t);
  await t.expect(home.modalPrev.exists).notOk();
});

test('The next arrow is shown', async t => {
  await openFirstCard(t);
  await t.expect(home.modalNext.visible).ok();
});

test('Clicking next arrow navigates to the next card', async t => {
  await openFirstCard(t);
  const firstTitle = await home.modalTitle.innerText;
  await t.click(home.modalNext);
  await t.expect(home.modalTitle.innerText).notEql(firstTitle).expect(home.modalPrev.visible).ok();
});

test('ArrowRight key navigates to the next card', async t => {
  await openFirstCard(t);
  const firstTitle = await home.modalTitle.innerText;
  await t.pressKey('right');
  await t.expect(home.modalTitle.innerText).notEql(firstTitle);
});

test('Company name links to LinkedIn profile and shows the LinkedIn icon', async t => {
  await openFirstCard(t);
  await t
    .expect(home.modalCompany.getAttribute('href'))
    .match(/linkedin\.com/i)
    .expect(home.modalCompany.find('svg').visible)
    .ok();
});

// when the last experience card is open

test('The next arrow is not shown', async t => {
  await openLastCard(t);
  await t.expect(home.modalNext.exists).notOk();
});

test('The previous arrow is shown', async t => {
  await openLastCard(t);
  await t.expect(home.modalPrev.visible).ok();
});

test('Clicking previous arrow navigates to the previous card', async t => {
  await openLastCard(t);
  const lastTitle = await home.modalTitle.innerText;
  await t.click(home.modalPrev);
  await t.expect(home.modalTitle.innerText).notEql(lastTitle).expect(home.modalNext.visible).ok();
});

// standalone

test('ArrowLeft key navigates to the previous card', async t => {
  await t.click(home.experienceCard(1)).expect(home.experienceModal.visible).ok();
  const secondTitle = await home.modalTitle.innerText;
  await t.pressKey('left');
  await t.expect(home.modalTitle.innerText).notEql(secondTitle).expect(home.modalPrev.exists).notOk();
});

// Skills

test('Skill pills link to the matching website', async t => {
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

  for (const { skill, href } of expectedLinks) {
    await t.expect(home.skillLinks.withExactText(skill).getAttribute('href')).eql(href);
  }
});

test('Linked skill pills are labelled as opening in a new tab', async t => {
  await t.expect(home.skillLinks.count).gt(0);
  const count = await home.skillLinks.count;
  for (let i = 0; i < count; i++) {
    const link = home.skillLinks.nth(i);
    const name = await link.innerText;
    await t
      .expect(link.getAttribute('href'))
      .match(/^https:\/\//)
      .expect(link.getAttribute('target'))
      .eql('_blank')
      .expect(link.getAttribute('rel'))
      .match(/noopener/)
      .expect(link.getAttribute('aria-label'))
      .eql(`${name} (opens in new tab)`);
  }
});

test('Practices skill pills are not links', async t => {
  await t.expect(home.practicesSkills.find('[data-testid="skill-tag"]').count).gt(0).expect(home.practicesSkills.find('a').exists).notOk();
});

// Links & Contact

test('GitHub link href matches github.com/sarahncrowe', async t => {
  const href = await home.githubLink.getAttribute('href');
  await t.expect(href).match(/github\.com\/sarahncrowe/i);
});

test('LinkedIn link href matches linkedin.com/in/', async t => {
  const href = await home.linkedinLink.getAttribute('href');
  await t.expect(href).match(/linkedin\.com\/in\//i);
});

test('Contact email is visible and correct', async t => {
  await t.expect(home.contactEmail.visible).ok();
  await t.expect(home.contactEmail.getAttribute('href')).eql('mailto:contact@sarahncrowe.com');
  await t.expect(home.contactEmail.getAttribute('aria-label')).eql('Email contact@sarahncrowe.com');
});

// Dark Mode

fixture`Personal Site - Home - Dark Mode`.page(BASE_URL).beforeEach(async t => {
  await setTheme('light');
  await t.navigateTo(BASE_URL);
});

test('Dark mode toggle is visible in the navbar', async t => {
  await t.expect(home.darkModeToggle.visible).ok();
});

test('User can toggle dark mode on and off', async t => {
  await t.expect(getHtmlClass()).notContains('dark');
  await t.expect(home.darkModeToggle.find('svg[data-icon="moon"]').exists).ok();
  await t.click(home.darkModeToggle);
  await t.expect(getHtmlClass()).contains('dark').expect(home.darkModeToggle.getAttribute('aria-pressed')).eql('true');
  await t.expect(home.darkModeToggle.find('svg[data-icon="sun"]').exists).ok();
  await t.click(home.darkModeToggle);
  await t.expect(getHtmlClass()).notContains('dark').expect(home.darkModeToggle.getAttribute('aria-pressed')).eql('false');
  await t.expect(home.darkModeToggle.find('svg[data-icon="moon"]').exists).ok();
});

test('Dark mode preference is saved to localStorage', async t => {
  await t.click(home.darkModeToggle);
  await t.expect(getTheme()).eql('dark');
});

// Mobile Menu

// TestCafe keeps the window size between tests, so it is set back to desktop size after each one
fixture`Personal Site - Home - Mobile Menu`
  .page(BASE_URL)
  .beforeEach(async t => {
    await t.resizeWindow(390, 844);
  })
  .afterEach(async t => {
    await t.resizeWindow(1280, 800);
  });

test('Mobile menu opens when the menu button is clicked', async t => {
  await t.expect(home.mobileMenu.visible).notOk().click(home.mobileMenuToggle).expect(home.mobileMenu.visible).ok();
});

test('Mobile menu links navigate to page sections', async t => {
  // About is last because it starts right at the bottom edge of the screen; in this order every link has to scroll
  const navSections = [
    { linkId: 'experience', sectionId: '#experience' },
    { linkId: 'contact', sectionId: '#contact' },
    { linkId: 'about', sectionId: '#about-detail' },
  ];

  for (const { linkId, sectionId } of navSections) {
    await t.click(home.mobileMenuToggle).click(home.mobileNavLink(linkId)).expect(home.mobileMenu.visible).notOk();
    // 'visible' also passes for sections that are scrolled off screen, so check the position instead
    await t.expect(Selector(sectionId).getBoundingClientRectProperty('top')).within(-1, 843);
  }
});

test('Using AI link in the mobile menu navigates to the Using AI page', async t => {
  await t.click(home.mobileMenuToggle).click(home.mobileNavLink('using-ai')).expect(getPath()).eql('/using-ai');
});

test('Sample Work link in the mobile menu navigates to the projects page', async t => {
  await t.click(home.mobileMenuToggle).click(home.mobileNavLink('projects')).expect(getPath()).eql('/projects');
});
