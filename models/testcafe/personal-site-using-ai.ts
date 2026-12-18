import { Selector } from 'testcafe';

class PersonalSiteUsingAI {
  heading: Selector;
  headerSection: Selector;
  byHandSection: Selector;
  reviewSection: Selector;
  reviewQuestions: Selector;
  examplesSection: Selector;
  exampleCode: (id: string) => Selector;
  exampleGithubLink: (id: string) => Selector;
  backToHomeLink: Selector;
  introProjectsLink: Selector;
  examplesProjectsLink: Selector;
  examplesGithubLink: Selector;
  projectsButton: Selector;

  constructor() {
    this.heading = Selector('h1');
    this.headerSection = Selector('[data-testid="using-ai-header"]');
    this.byHandSection = Selector('[data-testid="by-hand-section"]');
    this.reviewSection = Selector('[data-testid="review-section"]');
    this.reviewQuestions = Selector('[data-testid="review-questions"]');
    this.examplesSection = Selector('[data-testid="examples-section"]');
    this.exampleCode = (id: string) => Selector(`[data-testid="example-${id}"] pre`);
    this.exampleGithubLink = (id: string) => Selector(`[data-testid="example-link-${id}"]`);
    this.backToHomeLink = Selector('[data-testid="back-link"]');
    this.introProjectsLink = Selector('[data-testid="using-ai-intro-projects-link"]');
    this.examplesProjectsLink = Selector('[data-testid="examples-projects-link"]');
    this.examplesGithubLink = Selector('[data-testid="examples-github-link"]');
    this.projectsButton = Selector('[data-testid="using-ai-projects-cta"]');
  }
}

export const personalSiteUsingAI = new PersonalSiteUsingAI();
