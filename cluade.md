# Build a Beginner-to-Advanced Claude Code Learning Website

Build an interactive web application that teaches students and beginners how to use Claude Code, from their first terminal command to a complete software project. Use simple English, explain technical terms when they first appear, and assume learners may be new to AI, coding tools, Git, and the terminal.

## Research and Accuracy

Read the latest official Claude Code documentation before designing the course. Verify installation steps, commands, configuration paths, and supported features. Link the relevant official documentation from each module. Label version-specific, experimental, or platform-dependent features where appropriate.

## Course Structure

| Level | What learners should be able to do |
|---|---|
| Getting started | Explain what Claude Code does, install it, open a project, and understand files, folders, and basic terminal commands. |
| Beginner | Write a clear prompt, ask Claude to explain code, review proposed changes, fix a simple bug, and run a test. |
| Intermediate | Use Git to inspect changes, give Claude project context with `CLAUDE.md`, break down a feature into steps, and debug a failed command. |
| Advanced | Create and use skills, install and manage plugins, and understand when to use subagents, hooks, and MCP integrations. |

Teach learners to review diffs, verify AI-generated output, protect secrets, understand permission prompts, and recover from mistakes. Include common errors and show how to troubleshoot them.

## Skills and Plugins

Give skills and plugins their own hands-on modules.

- **Skills:** Explain what a skill is, where skills can come from, and how Claude discovers and uses them. Group examples by practical use, such as code review, testing, documentation, and project workflows. Explain which groupings are teaching examples and which are official Claude Code concepts.
- **Create a skill:** Walk through a complete `SKILL.md` example. Show the folder structure, required fields, how to try the skill, and how to confirm it ran. Include an exercise where learners write their own skill.
- **Plugins:** Explain what a plugin can contain and how plugin marketplaces work. Demonstrate how to browse, install, enable, update, disable, and remove a plugin using verified commands. Include what to check before installing one.
- **Choose the right feature:** Add a comparison table for `CLAUDE.md`, skills, plugins, subagents, hooks, and MCP. Give one concrete use case for each.

## Lesson and Exercise Format

Give every lesson a learning goal, a short explanation, a worked example, and a hands-on exercise. For each exercise, include:

1. A realistic task and any starter files or prerequisites.
2. A prompt or command the learner can try.
3. The expected result and a way to verify it.
4. Optional hints, a worked solution, and a short knowledge check.

Use interactive practice where it helps. Clearly label any simulated terminal output and show learners when to switch to their own terminal for real practice.

## Final Project

End the course with a guided capstone where students use Claude Code to build a **Student Assignment Tracker**. The app should let users add assignments, set due dates, mark work complete, and filter tasks by status.

Break the project into milestones. Have students plan the features, create the starter app, add project instructions in `CLAUDE.md`, implement and test features, debug a seeded bug, and create a reusable skill for reviewing their work. Include a short plugin exercise using a verified example, plus a fallback for learners who cannot install plugins.

Provide starter files, milestone checklists, acceptance criteria, a reference solution, and a self-assessment rubric. Add one optional extension so students can make the project their own.

## Website Experience

- Build a responsive, accessible interface with a course sidebar, lesson navigation, search, and progress tracking that persists locally.
- Add copy buttons for commands and prompts, expandable hints and solutions, and readable code examples.
- Include a glossary, a command cheat sheet, and a troubleshooting guide.
- Build and populate the full course. Every lesson, exercise, quiz, and capstone milestone should be usable.

Use your judgment to improve the examples, exercises, and lesson order. Prioritize features that help students practice independently and confirm their work. At the end, provide setup and run instructions, summarize the features you added, and verify the core learning flow from the first lesson through the capstone.