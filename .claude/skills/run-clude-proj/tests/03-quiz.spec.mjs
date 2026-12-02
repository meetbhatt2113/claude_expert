import { test, expect } from '@playwright/test';
import { freshPage, goTo } from './helpers.mjs';

// gs-what has 3 quiz questions; correct answers: q0=1, q1=2, q2=2 (0-based)
test.describe('Quiz interaction', () => {
  test.beforeEach(async ({ page }) => {
    await freshPage(page);
    await goTo(page, 'getting-started', 'gs-what');
  });

  test('quiz renders at least one question with 4 options', async ({ page }) => {
    const items = page.locator('.q-item');
    await expect(items.first()).toBeVisible();
    const opts = items.first().locator('.q-opt');
    await expect(opts).toHaveCount(4);
  });

  test('correct answer turns green', async ({ page }) => {
    // second option (index 1) is correct for q0
    const firstQ = page.locator('.q-item').first();
    await firstQ.locator('.q-opt').nth(1).click();
    await expect(firstQ.locator('.q-opt.correct')).toHaveCount(1);
    await expect(firstQ.locator('.q-opt.wrong')).toHaveCount(0);
  });

  test('wrong answer turns red and reveals correct option in green', async ({ page }) => {
    const firstQ = page.locator('.q-item').first();
    await firstQ.locator('.q-opt').nth(0).click(); // index 0 is wrong
    await expect(firstQ.locator('.q-opt.wrong')).toHaveCount(1);
    await expect(firstQ.locator('.q-opt.correct')).toHaveCount(1);
  });

  test('explanation appears after answering', async ({ page }) => {
    const firstQ = page.locator('.q-item').first();
    await firstQ.locator('.q-opt').first().click();
    await expect(firstQ.locator('.q-exp.show')).toBeVisible();
  });

  test('options are disabled after answering', async ({ page }) => {
    const firstQ = page.locator('.q-item').first();
    await firstQ.locator('.q-opt').first().click();
    const disabled = firstQ.locator('.q-opt.disabled');
    await expect(disabled).toHaveCount(4);
  });

  test('keyboard shortcut key 2 clicks second quiz option', async ({ page }) => {
    // focus must not be on input/textarea for shortcut to fire
    await page.locator('body').press('2');
    await page.waitForTimeout(200);
    const firstQ = page.locator('.q-item').first();
    // second option should now be answered
    const answered = firstQ.locator('.q-opt.correct, .q-opt.wrong');
    await expect(answered).toHaveCount(1);
    // the clicked option is index 1
    const clickedOpt = firstQ.locator('.q-opt').nth(1);
    await expect(clickedOpt).toHaveClass(/(correct|wrong)/);
  });

  test('quiz state persists after re-navigating to the same lesson', async ({ page }) => {
    // answer first question
    const firstQ = page.locator('.q-item').first();
    await firstQ.locator('.q-opt').nth(1).click();
    await page.waitForTimeout(300);

    // go to another lesson then come back
    await goTo(page, 'getting-started', 'gs-install');
    await goTo(page, 'getting-started', 'gs-what');

    // answered state should be restored
    const correctOpt = page.locator('.q-item').first().locator('.q-opt.correct');
    await expect(correctOpt).toHaveCount(1);
  });

  test('quiz score appears after answering all questions in a lesson', async ({ page }) => {
    const items = page.locator('.q-item');
    const count = await items.count();
    // answer all with the correct (index 1) for first question, skip checking correctness
    for (let i = 0; i < count; i++) {
      const opts = items.nth(i).locator('.q-opt:not(.disabled)');
      const n = await opts.count();
      if (n > 0) await opts.first().click();
      await page.waitForTimeout(150);
    }
    // quiz score block should appear
    await expect(page.locator('.quiz-score')).toBeVisible();
  });

  test('correct answer hint fades in on wrong answer', async ({ page }) => {
    const firstQ = page.locator('.q-item').first();
    await firstQ.locator('.q-opt').nth(0).click(); // wrong
    // hint appears briefly
    await expect(page.locator('#cans-hint')).toBeVisible();
  });
});
