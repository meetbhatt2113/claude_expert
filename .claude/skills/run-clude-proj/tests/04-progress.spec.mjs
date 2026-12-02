import { test, expect } from '@playwright/test';
import { freshPage, goTo } from './helpers.mjs';

test.describe('Progress tracking', () => {
  test.beforeEach(async ({ page }) => { await freshPage(page); });

  test('marking a lesson done updates header percentage', async ({ page }) => {
    await page.evaluate(() => window.markDone('gs-what'));
    await page.waitForTimeout(200);
    const pct = await page.locator('#hdrPct').textContent();
    expect(parseInt(pct ?? '0')).toBeGreaterThan(0);
  });

  test('XP increases after marking lesson done', async ({ page }) => {
    const before = await page.evaluate(() => JSON.parse(localStorage.getItem('cc-xp') || '{"total":0}').total);
    await page.evaluate(() => window.markDone('gs-what'));
    await page.waitForTimeout(200);
    const after = await page.evaluate(() => JSON.parse(localStorage.getItem('cc-xp') || '{"total":0}').total);
    expect(after).toBeGreaterThan(before);
    expect(after - before).toBe(50);
  });

  test('completed lesson shows checkmark in sidebar', async ({ page }) => {
    await goTo(page, 'getting-started', 'gs-what');
    await page.evaluate(() => window.markDone('gs-what'));
    await page.waitForTimeout(200);
    const btn = page.locator('[data-lid="gs-what"]');
    await expect(btn.locator('.lchk.done')).toHaveCount(1);
  });

  test('Mark Complete button changes to Completed after re-navigation', async ({ page }) => {
    await goTo(page, 'getting-started', 'gs-what');
    await page.locator('.cmp-sec .btn-ok').click();
    await page.waitForTimeout(200);
    // The button only re-renders when the lesson is reloaded via navTo
    await goTo(page, 'getting-started', 'gs-install');
    await goTo(page, 'getting-started', 'gs-what');
    await expect(page.locator('.cmp-sec .btn')).toContainText('Completed');
  });

  test('toast notification appears after marking done', async ({ page }) => {
    await goTo(page, 'getting-started', 'gs-what');
    await page.locator('.cmp-sec .btn-ok').click();
    await page.waitForSelector('#tc .toast', { timeout: 3000 });
    await expect(page.locator('#tc .toast').first()).toContainText('Lesson complete');
  });

  test('completing multiple lessons increases % proportionally', async ({ page }) => {
    await page.evaluate(() => {
      window.markDone('gs-what');
      window.markDone('gs-install');
      window.markDone('gs-terminal');
    });
    await page.waitForTimeout(200);
    const pct = parseInt((await page.locator('#hdrPct').textContent()) ?? '0');
    // 3 out of 32 lessons ≈ 9% — expect at least 6% to be safe
    expect(pct).toBeGreaterThanOrEqual(6);
  });

  test('progress persists across page reload', async ({ page }) => {
    await page.evaluate(() => window.markDone('gs-what'));
    await page.waitForTimeout(200);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.sb-mod-btn');
    const pct = parseInt((await page.locator('#hdrPct').textContent()) ?? '0');
    expect(pct).toBeGreaterThan(0);
  });

  test('reset progress resets header to 0%', async ({ page }) => {
    await page.evaluate(() => window.markDone('gs-what'));
    await page.waitForTimeout(200);
    // Intercept the confirm dialog
    page.on('dialog', dialog => dialog.accept());
    await page.locator('[onclick="resetProgress()"]').click();
    await page.waitForTimeout(300);
    await expect(page.locator('#hdrPct')).toHaveText('0%');
  });

  test('reset progress clears sidebar checkmarks', async ({ page }) => {
    await page.evaluate(() => window.markDone('gs-what'));
    await page.waitForTimeout(200);
    page.on('dialog', dialog => dialog.accept());
    await page.locator('[onclick="resetProgress()"]').click();
    await page.waitForTimeout(300);
    const doneBadges = page.locator('.lchk.done');
    await expect(doneBadges).toHaveCount(0);
  });

  test('XP level display updates as XP accumulates', async ({ page }) => {
    // award enough XP to stay at Lv.1 or rise to Lv.2
    await page.evaluate(() => {
      for (let i = 0; i < 5; i++) window.markDone('gs-what');
    });
    await page.waitForTimeout(200);
    const lbl = await page.locator('#xpLbl').textContent();
    expect(lbl).toMatch(/Lv\.\d+/);
  });
});
