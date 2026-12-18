import { type Locator, type Page } from '@playwright/test';

class UsingAIPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly headerSection: Locator;
  readonly byHandSection: Locator;
  readonly reviewSection: Locator;
  readonly reviewQuestions: Locator;
  readonly examplesSection: Locator;
  readonly backToHomeLink: Locator;
  readonly introProjectsLink: Locator;
  readonly examplesProjectsLink: Locator;
  readonly examplesGithubLink: Locator;
  readonly projectsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { level: 1 });
    this.headerSection = page.getByTestId('using-ai-header');
    this.byHandSection = page.getByTestId('by-hand-section');
    this.reviewSection = page.getByTestId('review-section');
    this.reviewQuestions = page.getByTestId('review-questions');
    this.examplesSection = page.getByTestId('examples-section');
    this.backToHomeLink = page.getByTestId('back-link');
    this.introProjectsLink = page.getByTestId('using-ai-intro-projects-link');
    this.examplesProjectsLink = page.getByTestId('examples-projects-link');
    this.examplesGithubLink = page.getByTestId('examples-github-link');
    this.projectsButton = page.getByTestId('using-ai-projects-cta');
  }

  exampleCode(id: string): Locator {
    return this.page.getByTestId(`example-${id}`).locator('pre');
  }

  exampleGithubLink(id: string): Locator {
    return this.page.getByTestId(`example-link-${id}`);
  }
}

export default UsingAIPage;
