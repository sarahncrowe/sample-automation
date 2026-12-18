import { test, expect } from '@playwright/test';
import HomePage from '../../../models/playwright/personal-site/home-page';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test.describe('Page Structure', () => {
  test('User can see the page title', async ({ page }) => {
    await expect(page).toHaveTitle(/sarah\s*crowe/i);
  });

  test('User can see all major sections', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.heroSection).toBeVisible();
    await expect(home.aboutSection).toBeVisible();
    await expect(home.experienceSection).toBeVisible();
    await expect(home.skillsSection).toBeVisible();
    await expect(home.contactSection).toBeVisible();
  });
});

test.describe('Navigation', () => {
  test('User can see the navigation bar', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.nav).toBeVisible();
    await expect(home.navBrand).toBeVisible();
    await expect(home.navLinks.first()).toBeVisible();
  });

  test('User can navigate to page sections', async ({ page }) => {
    // "Using AI" and "Sample Work" navigate to separate pages so they are excluded from the scroll test
    // About is last because it starts right at the bottom edge of the screen; in this order every link has to scroll
    const navSections = [
      { linkName: 'Experience & Skills', sectionLocator: '#experience' },
      { linkName: 'Contact', sectionLocator: '#contact' },
      { linkName: 'About', sectionLocator: '#about-detail' },
    ];

    for (const { linkName, sectionLocator } of navSections) {
      await page.getByRole('navigation').getByRole('link', { name: linkName }).click();
      await expect(page.locator(sectionLocator)).toBeInViewport();
    }
  });

  test('User can navigate to the Using AI page', async ({ page }) => {
    const home = new HomePage(page);
    await home.usingAINavLink.click();
    await expect(page).toHaveURL('/using-ai');
  });

  test('User can navigate to the projects page', async ({ page }) => {
    const home = new HomePage(page);
    await home.projectsNavLink.click();
    await expect(page).toHaveURL('/projects');
  });
});

test.describe('Mobile Menu', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('User can open the mobile menu', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.mobileMenu).toBeHidden();
    await home.mobileMenuToggle.click();
    await expect(home.mobileMenu).toBeVisible();
  });

  test('User can navigate to page sections', async ({ page }) => {
    const home = new HomePage(page);
    // About is last because it starts right at the bottom edge of the screen; in this order every link has to scroll
    const navSections = [
      { linkId: 'experience', sectionLocator: '#experience' },
      { linkId: 'contact', sectionLocator: '#contact' },
      { linkId: 'about', sectionLocator: '#about-detail' },
    ];

    for (const { linkId, sectionLocator } of navSections) {
      await home.mobileMenuToggle.click();
      await home.mobileNavLink(linkId).click();
      await expect(home.mobileMenu).toBeHidden();
      await expect(page.locator(sectionLocator)).toBeInViewport();
    }
  });

  test('User can navigate to the Using AI page', async ({ page }) => {
    const home = new HomePage(page);
    await home.mobileMenuToggle.click();
    await home.mobileNavLink('using-ai').click();
    await expect(page).toHaveURL('/using-ai');
  });

  test('User can navigate to the projects page', async ({ page }) => {
    const home = new HomePage(page);
    await home.mobileMenuToggle.click();
    await home.mobileNavLink('projects').click();
    await expect(page).toHaveURL('/projects');
  });
});

test.describe('Content', () => {
  test('User can read the hero introduction', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.heroSection).toBeVisible();
    await expect(home.heroHeading).toBeVisible();
    await expect(home.heroHeading).not.toBeEmpty();
  });

  test('User can read the about section', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.aboutSection).toBeVisible();
    await expect(home.aboutText).toBeVisible();
    await expect(home.aboutText).not.toBeEmpty();
  });

  test('User can see all images', async ({ page }) => {
    const home = new HomePage(page);
    // .all() does not wait, so without this check the test would pass with no images on the page
    await expect(home.images.first()).toBeVisible();
    for (const img of await home.images.all()) {
      await expect.poll(() => img.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
  });
});

test.describe('Experience', () => {
  test('Experience card grid is visible with all cards', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.experienceList).toBeVisible();
    const cards = await home.experienceCards.all();
    expect(cards.length).toBeGreaterThan(0);
    for (const card of cards) {
      await expect(card).toBeVisible();
    }
  });

  test.describe('when the first experience card is open', () => {
    test.beforeEach(async ({ page }) => {
      const home = new HomePage(page);
      await home.experienceCards.first().click();
      await expect(home.experienceModal).toBeVisible();
    });

    test('The modal displays content', async ({ page }) => {
      const home = new HomePage(page);
      await expect(home.modalTitle).not.toBeEmpty();
      await expect(home.modalDescription).not.toBeEmpty();
    });

    test('The modal closes when X button is clicked', async ({ page }) => {
      const home = new HomePage(page);
      await home.modalClose.click();
      await expect(home.experienceModal).toBeHidden();
    });

    test('The modal closes when Escape key is pressed', async ({ page }) => {
      const home = new HomePage(page);
      await page.keyboard.press('Escape');
      await expect(home.experienceModal).toBeHidden();
    });

    test('The previous arrow is not shown', async ({ page }) => {
      const home = new HomePage(page);
      await expect(home.modalPrev).not.toBeAttached();
    });

    test('The next arrow is shown', async ({ page }) => {
      const home = new HomePage(page);
      await expect(home.modalNext).toBeVisible();
    });

    test('Clicking next arrow navigates to the next card', async ({ page }) => {
      const home = new HomePage(page);
      const firstTitle = await home.modalTitle.textContent();
      await home.modalNext.click();
      await expect(home.modalTitle).not.toHaveText(firstTitle!);
      await expect(home.modalPrev).toBeVisible();
    });

    test('ArrowRight key navigates to the next card', async ({ page }) => {
      const home = new HomePage(page);
      const firstTitle = await home.modalTitle.textContent();
      await page.keyboard.press('ArrowRight');
      await expect(home.modalTitle).not.toHaveText(firstTitle!);
    });

    test('Company name links to LinkedIn profile and shows the LinkedIn icon', async ({ page }) => {
      const home = new HomePage(page);
      await expect(home.modalCompany).toHaveAttribute('href', /linkedin\.com/i);
      await expect(home.modalCompany.locator('svg')).toBeVisible();
    });
  });

  test.describe('when the last experience card is open', () => {
    test.beforeEach(async ({ page }) => {
      const home = new HomePage(page);
      await home.experienceCards.last().click();
      await expect(home.experienceModal).toBeVisible();
    });

    test('The next arrow is not shown', async ({ page }) => {
      const home = new HomePage(page);
      await expect(home.modalNext).not.toBeAttached();
    });

    test('The previous arrow is shown', async ({ page }) => {
      const home = new HomePage(page);
      await expect(home.modalPrev).toBeVisible();
    });

    test('Clicking previous arrow navigates to the previous card', async ({ page }) => {
      const home = new HomePage(page);
      const lastTitle = await home.modalTitle.textContent();
      await home.modalPrev.click();
      await expect(home.modalTitle).not.toHaveText(lastTitle!);
      await expect(home.modalNext).toBeVisible();
    });
  });

  test('ArrowLeft key navigates to the previous card', async ({ page }) => {
    const home = new HomePage(page);
    const cards = await home.experienceCards.all();
    await cards[1].click();
    await expect(home.experienceModal).toBeVisible();
    const secondTitle = await home.modalTitle.textContent();
    await page.keyboard.press('ArrowLeft');
    await expect(home.modalTitle).not.toHaveText(secondTitle!);
    await expect(home.modalPrev).not.toBeAttached();
  });
});

test.describe('Skills', () => {
  test('Skill pills link to the matching website', async ({ page }) => {
    const home = new HomePage(page);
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
      await expect(home.skillLinks.filter({ hasText: skill })).toHaveAttribute('href', href);
    }
  });

  test('Linked skill pills are labelled as opening in a new tab', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.skillLinks.first()).toBeVisible();
    for (const link of await home.skillLinks.all()) {
      const name = await link.innerText();
      await expect(link).toHaveAttribute('href', /^https:\/\//);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
      await expect(link).toHaveAttribute('aria-label', `${name} (opens in new tab)`);
    }
  });

  test('Clicking a skill pill opens its website in a new tab', async ({ page, context }) => {
    // Stub the external site so the test does not depend on it being up
    await context.route('https://playwright.dev/**', route => route.fulfill({ contentType: 'text/html', body: '<h1>Playwright</h1>' }));
    const home = new HomePage(page);
    const popupPromise = page.waitForEvent('popup');
    await home.skillLinks.filter({ hasText: 'Playwright' }).click();
    const popup = await popupPromise;
    await expect(popup).toHaveURL('https://playwright.dev/');
  });

  test('Practices skill pills are not links', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.practicesSkills.getByTestId('skill-tag').first()).toBeVisible();
    await expect(home.practicesSkills.getByRole('link')).toHaveCount(0);
  });
});

test.describe('Dark Mode', () => {
  test.beforeEach(async ({ page }) => {
    await page.evaluate(() => localStorage.setItem('theme', 'light'));
    await page.reload();
  });

  test('Dark mode toggle is visible in the navbar', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.darkModeToggle).toBeVisible();
  });

  test('User can toggle dark mode on and off', async ({ page }) => {
    const home = new HomePage(page);
    await expect(page.locator('html')).not.toHaveClass(/\bdark\b/);
    await expect(home.darkModeToggle.locator('svg[data-icon="moon"]')).toBeVisible();
    await home.darkModeToggle.click();
    // Soft assertions so the disable step always runs even if enable assertions fail
    await expect.soft(page.locator('html')).toHaveClass(/\bdark\b/);
    await expect.soft(home.darkModeToggle).toHaveAttribute('aria-pressed', 'true');
    await expect.soft(home.darkModeToggle.locator('svg[data-icon="sun"]')).toBeVisible();
    await home.darkModeToggle.click();
    await expect(page.locator('html')).not.toHaveClass(/\bdark\b/);
    await expect(home.darkModeToggle).toHaveAttribute('aria-pressed', 'false');
    await expect(home.darkModeToggle.locator('svg[data-icon="moon"]')).toBeVisible();
  });

  test('Dark mode preference is saved to localStorage', async ({ page }) => {
    const home = new HomePage(page);
    await home.darkModeToggle.click();
    const theme = await page.evaluate(() => localStorage.getItem('theme'));
    expect(theme).toBe('dark');
  });
});

test.describe('Links & Contact', () => {
  test('User can navigate to GitHub profile', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.githubLink).toHaveAttribute('href', /github\.com\/sarahncrowe/i);
  });

  test('User can navigate to LinkedIn profile', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.linkedinLink).toHaveAttribute('href', /linkedin\.com\/in\//i);
  });

  test('User can find contact information', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.contactEmail).toBeVisible();
    await expect(home.contactEmail).toHaveAttribute('href', 'mailto:contact@sarahncrowe.com');
    await expect(home.contactEmail).toHaveAttribute('aria-label', 'Email contact@sarahncrowe.com');
  });

  test('User can open external links in a new tab', async ({ page }) => {
    const externalLinks = await page.locator('a[href^="http"]:not([href*="sarahncrowe.com"])').all();
    expect(externalLinks.length).toBeGreaterThan(0);
    for (const link of externalLinks) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
  });
});
