/** Shared helper: navigate to base URL with a clean localStorage slate. */
export async function freshPage(page) {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.sb-mod-btn', { timeout: 8000 });
  // showWelcome() uses a 180ms fadeNav timer that removes all .active classes.
  // Waiting for .welcome ensures that callback has already fired before any navTo call.
  await page.waitForSelector('.welcome', { timeout: 3000 });
}

/** Navigate to a lesson via the exposed global. */
export async function goTo(page, modId, lesId) {
  await page.evaluate(([m, l]) => window.navTo(m, l), [modId, lesId]);
  await page.waitForSelector('.l-title', { timeout: 5000 });
  await page.waitForTimeout(200);
}
