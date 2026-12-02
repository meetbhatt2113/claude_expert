import { test, expect } from '@playwright/test';
import { freshPage, goTo } from './helpers.mjs';

// ── Theme ──────────────────────────────────────────────────────────────────
test.describe('Theme toggle', () => {
  test.beforeEach(async ({ page }) => { await freshPage(page); });

  test('default theme is light', async ({ page }) => {
    const theme = await page.$eval('html', el => el.getAttribute('data-theme'));
    expect(theme).toBe('light');
  });

  test('clicking theme button switches to dark', async ({ page }) => {
    await page.locator('#thBtn').click();
    const theme = await page.$eval('html', el => el.getAttribute('data-theme'));
    expect(theme).toBe('dark');
  });

  test('clicking theme button again reverts to light', async ({ page }) => {
    await page.locator('#thBtn').click();
    await page.locator('#thBtn').click();
    const theme = await page.$eval('html', el => el.getAttribute('data-theme'));
    expect(theme).toBe('light');
  });

  test('theme choice persists across reload', async ({ page }) => {
    await page.locator('#thBtn').click();
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.sb-mod-btn');
    const theme = await page.$eval('html', el => el.getAttribute('data-theme'));
    expect(theme).toBe('dark');
  });
});

// ── Search ─────────────────────────────────────────────────────────────────
test.describe('Search', () => {
  test.beforeEach(async ({ page }) => { await freshPage(page); });

  test('typing a lesson title shows results dropdown', async ({ page }) => {
    await page.locator('#srchIn').fill('terminal');
    await expect(page.locator('#srchRes.open')).toBeVisible();
    await expect(page.locator('.sri')).toHaveCount(await page.locator('.sri').count());
    const count = await page.locator('.sri').count();
    expect(count).toBeGreaterThan(0);
  });

  test('searching by tag returns matching lessons', async ({ page }) => {
    await page.locator('#srchIn').fill('install');
    await expect(page.locator('#srchRes.open')).toBeVisible();
    await expect(page.locator('.sri-t').first()).toBeVisible();
  });

  test('gibberish search shows "No results found"', async ({ page }) => {
    await page.locator('#srchIn').fill('xyzqqqnotexists');
    await expect(page.locator('#srchRes.open')).toBeVisible();
    await expect(page.locator('#srchRes')).toContainText('No results found');
  });

  test('clicking a search result navigates to that lesson', async ({ page }) => {
    await page.locator('#srchIn').fill('terminal');
    await page.waitForSelector('#srchRes.open');
    await page.locator('.sri').first().click();
    await page.waitForSelector('.l-title');
    await expect(page.locator('.l-title')).toBeVisible();
  });
});

// ── Modals ─────────────────────────────────────────────────────────────────
const MODALS = [
  { name: 'Glossary',        trigger: '[onclick="openModal(\'glosModal\')"]', id: 'glosModal' },
  { name: 'Cheat Sheet',     trigger: '[onclick="openModal(\'csModal\')"]',   id: 'csModal'   },
  { name: 'Troubleshooting', trigger: '[onclick="openModal(\'tsModal\')"]',   id: 'tsModal'   },
  { name: 'Badges',          trigger: '[onclick="openModal(\'badgesModal\')"]', id: 'badgesModal' },
  { name: 'Certificate',     trigger: '[onclick="openModal(\'certModal\')"]', id: 'certModal' },
  { name: 'Leaderboard',     trigger: '[onclick="openModal(\'lbModal\')"]',   id: 'lbModal'   },
];

test.describe('Modals', () => {
  test.beforeEach(async ({ page }) => { await freshPage(page); });

  for (const { name, trigger, id } of MODALS) {
    test(`${name} modal opens`, async ({ page }) => {
      await page.locator(trigger).first().click();
      await expect(page.locator(`#${id}.open`)).toBeVisible();
    });

    test(`${name} modal closes via X button`, async ({ page }) => {
      await page.locator(trigger).first().click();
      await page.locator(`#${id} .m-cls`).click();
      await expect(page.locator(`#${id}.open`)).toHaveCount(0);
    });

    test(`${name} modal closes by clicking overlay`, async ({ page }) => {
      await page.locator(trigger).first().click();
      await page.locator(`#${id}`).click({ position: { x: 5, y: 5 } }); // click outside modal box
      await page.waitForTimeout(200);
      await expect(page.locator(`#${id}.open`)).toHaveCount(0);
    });
  }

  test('Glossary modal has content', async ({ page }) => {
    await page.locator('[onclick="openModal(\'glosModal\')"]').first().click();
    await expect(page.locator('#glosContent .gl-term').first()).toBeVisible();
  });

  test('Cheat sheet modal has sections', async ({ page }) => {
    await page.locator('[onclick="openModal(\'csModal\')"]').first().click();
    await expect(page.locator('#csContent table').first()).toBeVisible();
  });

  test('showBookmarks shows toast when no bookmarks exist', async ({ page }) => {
    await page.locator('[onclick="showBookmarks()"]').click();
    await page.waitForSelector('#tc .toast', { timeout: 3000 });
    await expect(page.locator('#tc .toast').first()).toContainText('bookmark');
  });

  test('Bookmarks modal opens after a bookmark is added', async ({ page }) => {
    await goTo(page, 'getting-started', 'gs-what');
    await page.locator('#bmBtn').click();           // add bookmark
    await page.waitForTimeout(200);
    await page.locator('[onclick="showBookmarks()"]').click();
    await expect(page.locator('#bmModal.open')).toBeVisible();
  });
});

// ── Bookmarks ──────────────────────────────────────────────────────────────
test.describe('Bookmarks', () => {
  test.beforeEach(async ({ page }) => {
    await freshPage(page);
    await goTo(page, 'getting-started', 'gs-what');
  });

  test('bookmark button is visible on a lesson', async ({ page }) => {
    await expect(page.locator('#bmBtn')).toBeVisible();
  });

  test('clicking bookmark button marks lesson as bookmarked', async ({ page }) => {
    await page.locator('#bmBtn').click();
    await expect(page.locator('#bmBtn.bookmarked')).toHaveCount(1);
  });

  test('bookmarked lesson appears in bookmarks modal', async ({ page }) => {
    await page.locator('#bmBtn').click();
    await page.locator('[onclick="showBookmarks()"]').click();
    await expect(page.locator('#bmModal.open')).toBeVisible();
    await expect(page.locator('#bmList')).not.toBeEmpty();
  });

  test('clicking bookmark again removes it', async ({ page }) => {
    await page.locator('#bmBtn').click();
    await page.locator('#bmBtn').click();
    await expect(page.locator('#bmBtn.bookmarked')).toHaveCount(0);
  });
});

// ── Notes ──────────────────────────────────────────────────────────────────
test.describe('Lesson notes', () => {
  test.beforeEach(async ({ page }) => {
    await freshPage(page);
    await goTo(page, 'getting-started', 'gs-what');
  });

  test('notes section is present', async ({ page }) => {
    await expect(page.locator('.notes-wrap')).toBeVisible();
  });

  test('expanding notes shows textarea', async ({ page }) => {
    await page.locator('.notes-sum').click();
    await expect(page.locator('#notesTA')).toBeVisible();
  });

  test('typing a note saves it to localStorage', async ({ page }) => {
    await page.locator('.notes-sum').click();
    await page.locator('#notesTA').fill('My test note');
    await page.waitForTimeout(800); // debounce is 600 ms
    const saved = await page.evaluate(() => localStorage.getItem('cc-note-gs-what'));
    expect(saved).toBe('My test note');
  });

  test('note persists when navigating away and back', async ({ page }) => {
    await page.locator('.notes-sum').click();
    await page.locator('#notesTA').fill('Persistent note');
    await page.waitForTimeout(800);

    await goTo(page, 'getting-started', 'gs-install');
    await goTo(page, 'getting-started', 'gs-what');

    await page.locator('.notes-sum').click();
    await expect(page.locator('#notesTA')).toHaveValue('Persistent note');
  });
});

// ── Font size ──────────────────────────────────────────────────────────────
test.describe('Font size controls', () => {
  test.beforeEach(async ({ page }) => { await freshPage(page); });

  test('A+ button increases body font size', async ({ page }) => {
    const before = await page.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize));
    await page.locator('.fs-btn').nth(1).click(); // A+
    const after = await page.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize));
    expect(after).toBeGreaterThan(before);
  });

  test('A- button decreases body font size', async ({ page }) => {
    // first increase so we have room to decrease
    await page.locator('.fs-btn').nth(1).click();
    const before = await page.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize));
    await page.locator('.fs-btn').nth(0).click(); // A-
    const after = await page.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize));
    expect(after).toBeLessThan(before);
  });
});

// ── Reading progress bar ───────────────────────────────────────────────────
test.describe('Reading progress bar', () => {
  test.beforeEach(async ({ page }) => {
    await freshPage(page);
    await goTo(page, 'getting-started', 'gs-what');
  });

  test('progress bar element exists', async ({ page }) => {
    await expect(page.locator('.rpbar')).toBeVisible();
  });

  test('progress bar fills as user scrolls', async ({ page }) => {
    const before = await page.evaluate(() => parseFloat(document.getElementById('rpfill').style.width || '0'));
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(200);
    const after = await page.evaluate(() => parseFloat(document.getElementById('rpfill').style.width || '0'));
    expect(after).toBeGreaterThan(before);
  });
});

// ── Lesson content elements ────────────────────────────────────────────────
test.describe('Lesson content components', () => {
  test.beforeEach(async ({ page }) => {
    await freshPage(page);
    await goTo(page, 'getting-started', 'gs-install');
  });

  test('code blocks render', async ({ page }) => {
    await expect(page.locator('.cb').first()).toBeVisible();
  });

  test('copy button is present on code blocks', async ({ page }) => {
    await expect(page.locator('.cpbtn').first()).toBeVisible();
  });

  test('callout boxes render', async ({ page }) => {
    await expect(page.locator('.cal').first()).toBeVisible();
  });

  test('expandable sections work', async ({ page }) => {
    const expd = page.locator('details.expd').first();
    if (await expd.count() === 0) return; // lesson may not have one
    await expd.locator('summary').click();
    await expect(expd.locator('.expd-cnt')).toBeVisible();
  });

  test('exercise box renders', async ({ page }) => {
    // gs-install has an exbox
    await expect(page.locator('.exbox')).toBeVisible();
  });
});
