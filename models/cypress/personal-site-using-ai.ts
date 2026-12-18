class PersonalSiteUsingAI {
  heading: string;
  headerSection: string;
  byHandSection: string;
  reviewSection: string;
  reviewQuestions: string;
  examplesSection: string;
  backToHomeLink: string;
  introProjectsLink: string;
  examplesProjectsLink: string;
  examplesGithubLink: string;
  projectsButton: string;

  constructor() {
    this.heading = 'h1';
    this.headerSection = '[data-testid="using-ai-header"]';
    this.byHandSection = '[data-testid="by-hand-section"]';
    this.reviewSection = '[data-testid="review-section"]';
    this.reviewQuestions = '[data-testid="review-questions"]';
    this.examplesSection = '[data-testid="examples-section"]';
    this.backToHomeLink = '[data-testid="back-link"]';
    this.introProjectsLink = '[data-testid="using-ai-intro-projects-link"]';
    this.examplesProjectsLink = '[data-testid="examples-projects-link"]';
    this.examplesGithubLink = '[data-testid="examples-github-link"]';
    this.projectsButton = '[data-testid="using-ai-projects-cta"]';
  }

  exampleCode(id: string): string {
    return `[data-testid="example-${id}"] pre`;
  }

  exampleGithubLink(id: string): string {
    return `[data-testid="example-link-${id}"]`;
  }
}

export const personalSiteUsingAI = new PersonalSiteUsingAI();
