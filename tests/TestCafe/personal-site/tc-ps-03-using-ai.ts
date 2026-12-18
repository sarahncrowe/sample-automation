import { ClientFunction } from 'testcafe';
import { personalSiteUsingAI as usingAI } from '../../../models/testcafe/personal-site-using-ai';

const BASE_URL = `${process.env.BASE_URL || 'https://sarahncrowe.com'}/using-ai`;
const EXAMPLE_IDS = ['edge-cases', 'test-isolation', 'behaviour-not-copy'];

const getTitle = ClientFunction(() => document.title);
const getPath = ClientFunction(() => document.location.pathname);

fixture`Personal Site - Using AI`.page(BASE_URL);

// Page Structure

test('Page title contains "how I use AI"', async t => {
  await t.expect(getTitle()).match(/how i use ai/i);
});

test('Page heading contains "how I use AI"', async t => {
  await t
    .expect(usingAI.heading.visible)
    .ok()
    .expect(usingAI.heading.innerText)
    .match(/how i use ai/i);
});

test('All major sections are visible', async t => {
  await t
    .expect(usingAI.headerSection.visible)
    .ok()
    .expect(usingAI.byHandSection.visible)
    .ok()
    .expect(usingAI.reviewSection.visible)
    .ok()
    .expect(usingAI.reviewQuestions.visible)
    .ok()
    .expect(usingAI.examplesSection.visible)
    .ok();
});

// Examples

test('Each example shows its code', async t => {
  for (const id of EXAMPLE_IDS) {
    await t.expect(usingAI.exampleCode(id).visible).ok().expect(usingAI.exampleCode(id).innerText).notEql('');
  }
});

test('Each example links to its code on GitHub in a new tab', async t => {
  for (const id of EXAMPLE_IDS) {
    const link = usingAI.exampleGithubLink(id);
    await t
      .expect(link.visible)
      .ok()
      .expect(link.getAttribute('href'))
      .match(/github\.com\/sarahncrowe\/sample-automation\/blob\//)
      .expect(link.getAttribute('target'))
      .eql('_blank')
      .expect(link.getAttribute('rel'))
      .match(/noopener/);
  }
});

// Links

test('Back-to-home link navigates to home page', async t => {
  await t.click(usingAI.backToHomeLink).expect(getPath()).eql('/');
});

test('Introduction link navigates to projects page', async t => {
  await t.click(usingAI.introProjectsLink).expect(getPath()).eql('/projects');
});

test('Examples section link navigates to projects page', async t => {
  await t.click(usingAI.examplesProjectsLink).expect(getPath()).eql('/projects');
});

test('Button at the end of the page navigates to projects page', async t => {
  await t.click(usingAI.projectsButton).expect(getPath()).eql('/projects');
});

test('GitHub repo link opens the repository in a new tab', async t => {
  await t
    .expect(usingAI.examplesGithubLink.visible)
    .ok()
    .expect(usingAI.examplesGithubLink.getAttribute('href'))
    .eql('https://github.com/sarahncrowe/sample-automation')
    .expect(usingAI.examplesGithubLink.getAttribute('target'))
    .eql('_blank')
    .expect(usingAI.examplesGithubLink.getAttribute('rel'))
    .match(/noopener/);
});
