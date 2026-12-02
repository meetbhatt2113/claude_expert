2---
name: run-clude-proj
description: Run, screenshot, navigate, and interact with the Claude Code Expert learning platform. Use this skill to start the app, take screenshots, test lessons, answer quiz questions, verify XP/badge/progress features, or smoke-test after a code change.
---

## What this is

**Claude Code Expert** is a single-file static web app (`index.html`, ~1 900 lines). No build step. All state lives in `localStorage`. The driver starts a Python HTTP server and drives the app via Playwright (headless Chromium).

Driver: `.claude/skills/run-clude-proj/driver.mjs`
Screenshots land in the same directory as the driver.

---

## Prerequisites

Already present on this machine. Install once if missing:

```powershell
# Node 22 is available; Playwright chromium shell was already downloaded
# Install the playwright npm package inside the skill dir (already done)
cd .claude\skills\run-clude-proj
npm install
```

Python 3 must be on `PATH` (it is — `python --version` returns 3.13).

---

## Run (agent path)

All commands run from the **project root** (`clude_proj/`).

### Full smoke test (the main verification path)

```powershell
node .claude/skills/run-clude-proj/driver.mjs smoke
```

Outputs:
- `smoke-welcome.png` — sidebar + header with XP/streak
- `smoke-lesson.png`  — "What is Claude Code?" lesson body
- `smoke-quiz.png`    — quiz with one option selected
- `smoke-dark.png`    — dark mode; also shows badge + XP toast after markDone

All screenshots go to `.claude/skills/run-clude-proj/`.

### Screenshot only

```powershell
node .claude/skills/run-clude-proj/driver.mjs ss myshot.png
```

Takes a viewport screenshot of the welcome screen and saves to `myshot.png` (relative to cwd, or absolute path).

### Navigate to any lesson + screenshot

```powershell
node .claude/skills/run-clude-proj/driver.mjs nav getting-started gs-what lesson.png
```

Available module / lesson IDs:

| Module ID         | Lesson IDs                                               |
|-------------------|----------------------------------------------------------|
| `getting-started` | `gs-what` `gs-install` `gs-terminal` `gs-firstproject`  |
| `beginner`        | `bg-prompts` `bg-explain` `bg-review` `bg-bugs` `bg-tests` |
| `intermediate`    | `im-git` `im-claudemd` `im-features` `im-debug`         |
| `advanced`        | `adv-skills` `adv-plugins` `adv-subagents` `adv-hooks` `adv-mcp` |
| `skills-plugins`  | `sp-understanding` `sp-create` `sp-plugins` `sp-choose` |
| `final-project`   | `fp-plan` `fp-starter` `fp-claudemd` `fp-implement` `fp-debug` `fp-skill` `fp-plugin` |
| `real-world`      | `rw-cicd` `rw-review` `rw-refactor`                     |

### Click a quiz option

```powershell
# Navigate first, then click option index 0–3
node .claude/skills/run-clude-proj/driver.mjs quiz 1 quiz-opt1.png
```

Option index 0 = first choice, 1 = second, etc. For the first lesson (`gs-what`), option 1 is the correct answer ("A terminal-based coding assistant").

### Evaluate JS in the page

```powershell
node .claude/skills/run-clude-proj/driver.mjs eval "xpData.total"
node .claude/skills/run-clude-proj/driver.mjs eval "completedLessons() + '/' + totalLessons()"
node .claude/skills/run-clude-proj/eval "MODULES.length"
```

---

## Run (human path)

Open a terminal in `clude_proj/`, run:

```powershell
python -m http.server 7430
```

Then open `http://localhost:7430/` in a browser. Ctrl-C to stop.

---

## Gotchas

- **`playwright` must be npm-installed in the skill dir**, not globally. The global `npx playwright` works for the CLI but `import { chromium } from 'playwright'` fails unless `node_modules/playwright` exists relative to the driver. It's already in `.claude/skills/run-clude-proj/node_modules/`.

- **No `chromium-cli` on Windows.** The instructions reference `chromium-cli` as the standard web-app driver — it's Linux-only. Use `playwright` directly (the driver does this).

- **Port 7430 may already be in use** if a previous driver run left the Python server alive. The driver detects this with `fetch()` and skips starting a new server — that's by design.

- **localStorage state bleeds between smoke runs.** The smoke test picks up XP/progress from the previous run. This is intentional (proves persistence works) but means the XP shown in `smoke-welcome.png` accumulates. If you need a clean slate, evaluate: `node driver.mjs eval "localStorage.clear()"` then rerun.

- **Badge toast and XP toast appear in `smoke-dark.png`** (not in lesson.png) because `markDone()` fires after the screenshot is taken in `smoke-lesson.png`. Both toasts are visible in the dark-mode screenshot at the right edge.

- **`window.navTo` / `window.markDone` must be global.** They are — the app defines them as `function` declarations (not `const`) so they're on `window`. Calling them via `page.evaluate` works without wrapping.

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| `Cannot find package 'playwright'` | `cd .claude/skills/run-clude-proj && npm install` |
| `Waiting for .sb-mod-btn timed out` | Python server didn't start in 1.5 s — try `python -m http.server 7430` manually first, then rerun |
| Screenshot is blank white | The welcome screen's content area only renders after `showWelcome()` runs; the driver waits for `.sb-mod-btn`, not `.welcome` — if you see blank, check the eval: `document.querySelector('.welcome')` to confirm JS ran |
| Port conflict error from Python | `netstat -ano | findstr 7430` to find the PID, then kill it |
