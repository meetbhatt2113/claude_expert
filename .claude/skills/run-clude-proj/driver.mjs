#!/usr/bin/env node
/**
 * driver.mjs — harness for the Claude Code Expert static web app.
 *
 * Usage:
 *   node driver.mjs smoke                        — full smoke test, screenshots to skill dir
 *   node driver.mjs ss [out.png]                 — screenshot welcome screen
 *   node driver.mjs nav <modId> <lesId> [out.png]— navigate to lesson + screenshot
 *   node driver.mjs eval <js-expression>         — evaluate JS in page, print result
 *   node driver.mjs quiz <nthOption(0-based)> [out.png]  — click quiz option + screenshot
 *
 * The script starts the HTTP server if not already running, interacts, then exits.
 *
 * Environment:
 *   PORT  — override default 7430
 */

import { chromium }  from 'playwright';
import { spawn }     from 'child_process';
import { resolve, dirname } from 'path';
import { fileURLToPath }    from 'url';

const __dir  = dirname(fileURLToPath(import.meta.url));
const ROOT   = resolve(__dir, '..', '..', '..'); // project root
const PORT   = parseInt(process.env.PORT || '7430');
const SS_DIR = __dir; // screenshots land next to driver.mjs by default

async function checkServer() {
  try { return (await fetch(`http://localhost:${PORT}/`)).ok; } catch { return false; }
}

async function startServer() {
  const srv = spawn('python', ['-m', 'http.server', String(PORT)], {
    cwd: ROOT, stdio: 'ignore', detached: false
  });
  // give python 1.5 s to bind
  await new Promise(r => setTimeout(r, 1500));
  return srv;
}

async function withPage(fn) {
  let srv;
  if (!(await checkServer())) {
    console.log(`Starting HTTP server on port ${PORT} …`);
    srv = await startServer();
  }

  const browser = await chromium.launch({ headless: true });
  const ctx     = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page    = await ctx.newPage();
  page.on('pageerror', () => {}); // suppress noisy errors

  await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.sb-mod-btn', { timeout: 8000 });

  try   { await fn(page); }
  finally {
    await browser.close();
    if (srv) srv.kill();
  }
}

const [,, cmd, ...rest] = process.argv;

switch (cmd) {

  case 'smoke': {
    await withPage(async page => {
      // 1. Welcome screen
      const ssWelcome = resolve(SS_DIR, 'smoke-welcome.png');
      await page.screenshot({ path: ssWelcome });
      console.log('✓ welcome screen →', ssWelcome);

      // 2. Verify XP label present
      const xp = await page.$eval('#xpLbl', el => el.textContent);
      console.log('✓ XP label:', xp);

      // 3. Navigate to first lesson
      await page.evaluate(() => window.navTo('getting-started', 'gs-what'));
      await page.waitForTimeout(400);
      const lesTitle = await page.$eval('.l-title', el => el.innerText);
      console.log('✓ lesson loaded:', lesTitle);

      const ssLesson = resolve(SS_DIR, 'smoke-lesson.png');
      await page.screenshot({ path: ssLesson });
      console.log('✓ lesson screenshot →', ssLesson);

      // 4. Answer first quiz question
      const opts = await page.$$('.q-opt:not(.disabled)');
      if (opts.length) {
        await opts[0].click();
        await page.waitForTimeout(300);
        const ssQuiz = resolve(SS_DIR, 'smoke-quiz.png');
        await page.screenshot({ path: ssQuiz });
        console.log('✓ quiz answered →', ssQuiz);
      } else {
        console.log('  (no quiz options found on this lesson)');
      }

      // 5. Mark lesson complete
      await page.evaluate(() => window.markDone('gs-what'));
      await page.waitForTimeout(200);
      const xpAfter = await page.$eval('#xpLbl', el => el.textContent);
      console.log('✓ lesson marked done, XP now:', xpAfter);

      // 6. Dark mode toggle
      await page.click('#thBtn');
      await page.waitForTimeout(200);
      const theme = await page.$eval('html', el => el.getAttribute('data-theme'));
      console.log('✓ dark mode toggled, theme:', theme);
      const ssDark = resolve(SS_DIR, 'smoke-dark.png');
      await page.screenshot({ path: ssDark });
      console.log('✓ dark mode screenshot →', ssDark);

      console.log('\nSmoke test passed.');
    });
    break;
  }

  case 'ss': {
    const out = rest[0] ? resolve(rest[0]) : resolve(SS_DIR, 'ss.png');
    await withPage(async page => {
      await page.screenshot({ path: out });
      console.log('screenshot →', out);
    });
    break;
  }

  case 'nav': {
    const [modId, lesId, outFile] = rest;
    if (!modId || !lesId) { console.error('usage: nav <modId> <lesId> [out.png]'); process.exit(1); }
    const out = outFile ? resolve(outFile) : resolve(SS_DIR, `nav-${lesId}.png`);
    await withPage(async page => {
      await page.evaluate(([m, l]) => window.navTo(m, l), [modId, lesId]);
      await page.waitForTimeout(400);
      const title = await page.$eval('.l-title', el => el.innerText).catch(() => '(no title)');
      console.log('lesson:', title);
      await page.screenshot({ path: out });
      console.log('screenshot →', out);
    });
    break;
  }

  case 'eval': {
    const js = rest.join(' ');
    await withPage(async page => {
      const result = await page.evaluate(js);
      console.log(JSON.stringify(result, null, 2));
    });
    break;
  }

  case 'quiz': {
    const n   = parseInt(rest[0] || '0');
    const out = rest[1] ? resolve(rest[1]) : resolve(SS_DIR, 'quiz.png');
    await withPage(async page => {
      // navigate to a lesson with a quiz first
      await page.evaluate(() => window.navTo('getting-started', 'gs-what'));
      await page.waitForTimeout(400);
      const opts = await page.$$('.q-opt:not(.disabled)');
      if (!opts.length) { console.error('no quiz options visible'); process.exit(1); }
      await opts[Math.min(n, opts.length - 1)].click();
      await page.waitForTimeout(300);
      await page.screenshot({ path: out });
      console.log('quiz option', n, 'clicked →', out);
    });
    break;
  }

  default:
    console.log(`Usage:
  node driver.mjs smoke
  node driver.mjs ss [out.png]
  node driver.mjs nav <modId> <lesId> [out.png]
  node driver.mjs eval <js-expression>
  node driver.mjs quiz <nth(0-based)> [out.png]`);
    process.exit(1);
}
