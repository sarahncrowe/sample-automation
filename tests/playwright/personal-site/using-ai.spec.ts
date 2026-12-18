import { test, expect } from '@playwright/test';
import UsingAIPage from '../../../models/playwright/personal-site/using-ai-page';

const EXAMPLE_IDS = ['edge-cases', 'test-isolation', 'behaviour-not-copy'];

test.beforeEach(async ({ page }) => {
  await page.goto('/using-ai');
});

test.describe('Page Structure', () => {
  test('User can see the page title', async ({ page }) => {
    await expect(page).toHaveTitle(/how i use ai/i);
  });

  test('User can see the page heading', async ({ page }) => {
    const usingAI = new UsingAIPage(page);
    await expect(usingAI.heading).toBeVisible();
    await expect(usingAI.heading).toHaveText(/how i use ai/i);
  });

  test('User can see all major sections', async ({ page }) => {
    const usingAI = new UsingAIPage(page);
    await expect(usingAI.headerSection).toBeVisible();
    await expect(usingAI.byHandSection).toBeVisible();
    await expect(usingAI.reviewSection).toBeVisible();
    await expect(usingAI.reviewQuestions).toBeVisible();
    await expect(usingAI.examplesSection).toBeVisible();
  });
});

test.describe('Examples', () => {
  test('User can see the code for each example', async ({ page }) => {
    const usingAI = new UsingAIPage(page);
    for (const id of EXAMPLE_IDS) {
      await expect(usingAI.exampleCode(id)).toBeVisible();
      await expect(usingAI.exampleCode(id)).not.toBeEmpty();
    }
  });

  test('Each example links to its code on GitHub in a new tab', async ({ page }) => {
    const usingAI = new UsingAIPage(page);
    for (const id of EXAMPLE_IDS) {
      const link = usingAI.exampleGithubLink(id);
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', /github\.com\/sarahncrowe\/sample-automation\/blob\//);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
  });
});

test.describe('Links', () => {
  test('User can navigate back to the home page', async ({ page }) => {
    const usingAI = new UsingAIPage(page);
    await usingAI.backToHomeLink.click();
    await expect(page).toHaveURL('/');
  });

  test('User can navigate to the projects page from the introduction', async ({ page }) => {
    const usingAI = new UsingAIPage(page);
    await usingAI.introProjectsLink.click();
    await expect(page).toHaveURL('/projects');
  });

  test('User can navigate to the projects page from the examples section', async ({ page }) => {
    const usingAI = new UsingAIPage(page);
    await usingAI.examplesProjectsLink.click();
    await expect(page).toHaveURL('/projects');
  });

  test('User can navigate to the projects page from the button at the end of the page', async ({ page }) => {
    const usingAI = new UsingAIPage(page);
    await usingAI.projectsButton.click();
    await expect(page).toHaveURL('/projects');
  });

  test('User can open the GitHub repository in a new tab', async ({ page }) => {
    const usingAI = new UsingAIPage(page);
    await expect(usingAI.examplesGithubLink).toBeVisible();
    await expect(usingAI.examplesGithubLink).toHaveAttribute('href', 'https://github.com/sarahncrowe/sample-automation');
    await expect(usingAI.examplesGithubLink).toHaveAttribute('target', '_blank');
    await expect(usingAI.examplesGithubLink).toHaveAttribute('rel', /noopener/);
  });
});
