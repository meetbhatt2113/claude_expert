import { test, expect } from '@playwright/test';
import { freshPage, goTo } from './helpers.mjs';

const ALL_MODULES = [
  { mod: 'getting-started', les: 'gs-what',         title: 'What is Claude Code?' },
  { mod: 'beginner',        les: 'bg-prompts',       title: 'Writing Your First Prompt' },
  { mod: 'intermediate',    les: 'im-git',           title: 'Using Git with Claude Code' },
  { mod: 'advanced',        les: 'adv-skills',       title: 'Creating Custom Skills' },
  { mod: 'skills-plugins',  les: 'sp-understanding', title: 'Understanding Skills' },
  { mod: 'final-project',   les: 'fp-plan',          title: 'Milestone 1' },
  { mod: 'real-world',      les: 'rw-cicd',          title: 'Claude Code in CI/CD' },
];

test.describe('Sidebar', () => {
  test.beforeEach(async ({ page }) => { await freshPage(page); });

  test('sidebar has a button for every module', async ({ page }) => {
    // first module's lessons pane is auto-expanded; count unique mod buttons
    const btns = page.locator('.sb-mod-btn');
    const count = await btns.count();
    expect(count).toBeGreaterThanOrEqual(7);
  });

  test('clicking a module button expands its lesson list', async ({ page }) => {
    const secondMod = page.locator('.sb-mod-btn').nth(1);
    await secondMod.click();
    // The sibling .sb-lessons should now be open
    const pane = page.locator('.sb-lessons.open').first();
    await expect(pane).toBeVisible();
  });

  test('clicking an expanded module collapses it', async ({ page }) => {
    const firstMod = page.locator('.sb-mod-btn').first();
    // First module starts expanded — click to collapse
    await firstMod.click();
    const openPanes = page.locator('.sb-lessons.open');
    expect(await openPanes.count()).toBe(0);
  });

  test('active lesson is highlighted in sidebar', async ({ page }) => {
    await goTo(page, 'getting-started', 'gs-what');
    // navTo sets active class synchronously; scope to the specific button
    await expect(page.locator('[data-lid="gs-what"]')).toHaveClass(/active/);
  });
});

test.describe('Lesson navigation', () => {
  test.beforeEach(async ({ page }) => { await freshPage(page); });

  for (const { mod, les, title } of ALL_MODULES) {
    test(`navTo loads "${title}"`, async ({ page }) => {
      await goTo(page, mod, les);
      await expect(page.locator('.l-title')).toContainText(title);
    });
  }

  test('lesson shows breadcrumb with module and lesson title', async ({ page }) => {
    await goTo(page, 'getting-started', 'gs-what');
    await expect(page.locator('.l-crumb')).toContainText('Getting Started');
    await expect(page.locator('.l-crumb')).toContainText('What is Claude Code?');
  });

  test('lesson shows learning goal', async ({ page }) => {
    await goTo(page, 'getting-started', 'gs-what');
    await expect(page.locator('.l-goal')).toBeVisible();
    await expect(page.locator('.l-goal')).toContainText('Goal:');
  });

  test('lesson shows estimated read time', async ({ page }) => {
    await goTo(page, 'getting-started', 'gs-what');
    await expect(page.locator('.rtime')).toContainText('min read');
  });

  test('Next button navigates to following lesson', async ({ page }) => {
    await goTo(page, 'getting-started', 'gs-what');
    await page.locator('.l-nav .btn-p').click();
    // fadeNav + renderLesson replaces .l-title; wait for text to change
    await page.waitForFunction(
      () => document.querySelector('.l-title')?.textContent !== 'What is Claude Code?',
      { timeout: 5000 }
    );
    await expect(page.locator('.l-title')).not.toHaveText('What is Claude Code?');
  });

  test('first lesson has no Prev button', async ({ page }) => {
    await goTo(page, 'getting-started', 'gs-what');
    // prev slot is an empty <div>, not a button
    const prevBtn = page.locator('.l-nav .btn-s');
    await expect(prevBtn).toHaveCount(0);
  });

  test('Prev button on second lesson navigates back', async ({ page }) => {
    await goTo(page, 'getting-started', 'gs-install');
    const prev = page.locator('.l-nav .btn-s');
    await expect(prev).toBeVisible();
    await prev.click();
    await page.waitForSelector('.l-title');
    await expect(page.locator('.l-title')).toContainText('What is Claude Code?');
  });

  test('mobile menu button is visible at mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page.locator('#menuBtn')).toBeVisible();
  });
});
