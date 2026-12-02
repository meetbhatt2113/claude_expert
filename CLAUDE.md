# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this project is

**Claude Code Expert** — an interactive learning platform that teaches Claude Code from installation through advanced workflows. Single-file static web app with no build step, no dependencies, no framework.

## Running the app

```powershell
python -m http.server 7430
# then open http://localhost:7430/
```

Use the `run-clude-proj` skill (`/run-clude-proj`) for headless browser testing. It starts the server and drives Playwright:

```powershell
# Full smoke test (4 screenshots)
node .claude/skills/run-clude-proj/driver.mjs smoke

# Screenshot welcome screen
node .claude/skills/run-clude-proj/driver.mjs ss myshot.png

# Navigate to a specific lesson + screenshot
node .claude/skills/run-clude-proj/driver.mjs nav getting-started gs-what lesson.png

# Evaluate JS in the page
node .claude/skills/run-clude-proj/driver.mjs eval "xpData.total"

# Reset state between smoke runs
node .claude/skills/run-clude-proj/driver.mjs eval "localStorage.clear()"
```

Screenshots land in `.claude/skills/run-clude-proj/`.

## Architecture

Everything lives in `index.html` (~1928 lines). No separate JS or CSS files. Structure top-to-bottom:

1. **CSS** (lines 8–236) — CSS custom properties for theming (`--p`, `--bg`, `--sur`, etc.); `[data-theme=dark]` overrides
2. **HTML shell** (lines 240–345) — fixed header, `<nav id="sidebar">`, `<main id="content">`, modals, toast container
3. **`<script>` block** (line 346–end) — all logic and all course content

### Content data structure

```js
var MODULES = [
  { id: 'getting-started', icon: '...', title: '...', desc: '...',
    lessons: [
      { id: 'gs-what', title: '...', tags: '...', goal: '...',
        content: function() { return '<html string>'; }
      }, ...
    ]
  }, ...
]
```

Each `content()` is a **lazy function** called only when the lesson is rendered. It returns a raw HTML string built from helper functions:

| Helper | Output |
|---|---|
| `cb(lang, code, label)` | Syntax-highlighted code block with copy button |
| `cal(type, title, body)` | Callout box — `'info'`, `'warn'`, `'ok'`, `'err'` |
| `exbox(steps[], title)` | Numbered exercise box |
| `quizBlock(questions[])` | Quiz with `{q, opts[], ans}` per question |
| `expd(summary, body)` | `<details>` expandable |
| `tbl(headers[], rows[][])` | Table |

### State (all in `localStorage`)

| Key | Contents |
|---|---|
| `cc-prog` | `{lessonId: true}` — completed lessons |
| `cc-ms` | `{milestoneId: bool}` — capstone milestone checkboxes |
| `cc-quiz` | `{lesId: {qi: {cidx, ok}}}` — per-question answers |
| `cc-theme` | `'light'` or `'dark'` |
| `cc-note-{lesId}` | Free-text lesson notes |
| `cc-xp` | `{total, level, xp}` — XP/level data |
| `cc-streak` | `{count, last}` — daily streak |
| `cc-badges` | `{badgeId: true}` — earned badges |
| `cc-bookmarks` | `[{lesId, modId, title}]` |
| `cc-lb` | Leaderboard entries |
| `cc-fontsize` | Font size delta (integer) |

### Key functions

- `navTo(modId, lesId)` — navigate to a lesson (also exposed on `window`)
- `markDone(lesId)` — mark lesson complete, award 50 XP, check badges (also on `window`)
- `showWelcome()` — render the home screen
- `renderLesson(mod, les)` — render lesson HTML into `#content`
- `buildSidebar()` — rebuild the sidebar from `MODULES` and `progress`
- `updateProgressUI()` — sync progress bar and check marks
- `awardXP(n)` / `checkBadges()` / `initStreak()` — gamification

### Module and lesson IDs

| Module ID | Lesson IDs |
|---|---|
| `getting-started` | `gs-what` `gs-terms` `gs-install` `gs-terminal` `gs-firstproject` |
| `beginner` | `bg-prompts` `bg-explain` `bg-review` `bg-bugs` `bg-tests` |
| `intermediate` | `im-git` `im-claudemd` `im-features` `im-debug` |
| `advanced` | `adv-skills` `adv-plugins` `adv-subagents` `adv-hooks` `adv-mcp` |
| `skills-plugins` | `sp-understanding` `sp-create` `sp-plugins` `sp-choose` |
| `final-project` | `fp-plan` `fp-starter` `fp-claudemd` `fp-implement` `fp-debug` `fp-skill` `fp-plugin` |
| `real-world` | `rw-cicd` `rw-review` `rw-refactor` |

## Important constraints

- **Single file only** — the project intentionally stays as one `index.html` for GitHub Pages compatibility. Do not split into separate CSS/JS files unless explicitly asked.
- **No build step** — no npm, no bundler, no transpilation for the app itself. `node_modules/` under `.claude/skills/` is for the Playwright driver only.
- **Port 7430 may already be in use** from a prior driver run. The driver detects this and reuses the running server — this is by design.
- **`window.navTo` and `window.markDone` must stay as `function` declarations** (not `const`/`let`) so they're accessible from Playwright's `page.evaluate`.
