import { test, expect } from '@playwright/test';
import { freshPage } from './helpers.mjs';

test.describe('Welcome screen', () => {
  test.beforeEach(async ({ page }) => { await freshPage(page); });

  test('page has correct title', async ({ page }) => {
    await expect(page).toHaveTitle('Claude Code Expert — Interactive Learning Platform');
  });

  test('header logo is visible', async ({ page }) => {
    await expect(page.locator('.hdr-logo')).toContainText('Claude Code Expert');
  });

  test('XP label shows level', async ({ page }) => {
    const xp = page.locator('#xpLbl');
    await expect(xp).toBeVisible();
    await expect(xp).toContainText('Lv.');
  });

  test('streak badge is visible', async ({ page }) => {
    await expect(page.locator('#streakBadge')).toBeVisible();
  });

  test('progress starts at 0%', async ({ page }) => {
    await expect(page.locator('#hdrPct')).toHaveText('0%');
  });

  test('welcome screen renders module cards', async ({ page }) => {
    const cards = page.locator('.wcard');
    await expect(cards).toHaveCount(7);
  });

  test('each module card has an icon, title, and lesson count', async ({ page }) => {
    const first = page.locator('.wcard').first();
    await expect(first.locator('.wcard-ico')).toBeVisible();
    await expect(first.locator('h3')).toBeVisible();
    await expect(first.locator('p')).toContainText('lessons');
  });

  test('clicking a module card navigates to its first lesson', async ({ page }) => {
    await page.locator('.wcard').first().click();
    await expect(page.locator('.l-title')).toBeVisible();
    await expect(page.locator('.l-goal')).toBeVisible();
  });

  test('clicking logo returns to welcome screen from a lesson', async ({ page }) => {
    await page.locator('.wcard').first().click();
    await page.waitForSelector('.l-title');
    await page.locator('.hdr-logo').click();
    await expect(page.locator('.welcome')).toBeVisible();
  });

  test('sidebar renders module buttons', async ({ page }) => {
    const modBtns = page.locator('.sb-mod-btn');
    await expect(modBtns).toHaveCount(await modBtns.count()); // at least visible
    const count = await modBtns.count();
    expect(count).toBeGreaterThanOrEqual(7);
  });

  test('font size buttons are present', async ({ page }) => {
    await expect(page.locator('.fs-btn').first()).toBeVisible();
  });
});
