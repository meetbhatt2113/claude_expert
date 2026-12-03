var MODULES = [

// MODULE 0: GETTING STARTED
{id:'getting-started', icon:'&#128640;', title:'Getting Started', desc:'Install, authenticate, and launch',
 lessons:[
  {id:'gs-what', title:'What is Claude Code?', tags:'introduction overview anthropic terminal ai tool',
   goal:'Understand what Claude Code is, what it can do, and how it differs from other AI tools',
   content: function() { return [
    '<h2>What is Claude Code?</h2>',
    '<p>Claude Code is an AI-powered coding assistant that runs directly in your computer\'s <strong>terminal</strong> (the text window where you type commands). It was made by Anthropic &mdash; the company behind the Claude AI model.</p>',
    '<p>Unlike browser-based AI chats, Claude Code lives <em>inside your project folder</em>. It can read your actual files, write real code, and run commands on your behalf.</p>',
    cal('info','Beginner Friendly','If you have never used a terminal before, that is perfectly fine. Lesson 3 covers everything you need. Claude Code helps you <em>avoid</em> writing most code manually.'),
    '<h2>What Can Claude Code Do?</h2>',
    '<ul><li>Read and write files in your project</li><li>Run build, test, and other terminal commands</li><li>Search through your entire codebase</li><li>Explain what any piece of code does</li><li>Find and fix bugs automatically</li><li>Ask your permission before making changes (by default)</li></ul>',
    '<h2>How is it Different from Claude.ai or ChatGPT?</h2>',
    tbl(['Feature','Browser Chat','Claude Code'],[
      ['Sees your actual files','&#10060;','&#9989;'],
      ['Runs terminal commands','&#10060;','&#9989;'],
      ['Edits code directly','&#10060;','&#9989;'],
      ['Runs your tests','&#10060;','&#9989;'],
      ['Remembers your project','&#10060; session only','&#9989; via CLAUDE.md']
    ]),
    '<h2>Key Terms</h2>',
    '<ul><li><strong>Terminal:</strong> A text window where you type commands to control your computer.</li>',
    '<li><strong>Agentic tool:</strong> A tool that can take multiple steps on its own, not just answer questions.</li>',
    '<li><strong>CLAUDE.md:</strong> A special file you create to give Claude context about your project.</li>',
    '<li><strong>Skill:</strong> A custom slash command that teaches Claude a reusable workflow.</li>',
    '<li><strong>MCP:</strong> Model Context Protocol &mdash; connects Claude to external tools.</li></ul>',
    quizBlock([
      {q:'What type of tool is Claude Code?',opts:['A web app in your browser','A terminal-based coding assistant','A mobile app','A VS Code extension'],ans:1},
      {q:'Which company created Claude Code?',opts:['OpenAI','Google','Anthropic','Microsoft'],ans:2},
      {q:'What file gives Claude context about your project?',opts:['README.md','package.json','CLAUDE.md','.env'],ans:2}
    ])
   ].join(''); }
  },
  {id:'gs-terms', title:'Key Words Explained (Hooks, Harness &amp; More)', tags:'glossary words terms vocabulary harness hooks model tool permission context token agent settings plan mode headless mcp skill subagent plugin simple meaning',
   goal:'Understand the big Claude Code words &mdash; harness, hooks, tools, permissions, context and more &mdash; in simple language, and see how each one is used',
   content: function() { return [
    '<h2>Why Learn These Words?</h2>',
    '<p>When you read Claude Code docs you see words like <strong>harness</strong>, <strong>hooks</strong>, <strong>tools</strong> and <strong>context window</strong>. They sound scary, but each one is a simple idea. This lesson explains every word in plain language, gives a real-life example, and shows how you actually use it.</p>',
    '<h2>The Big Picture in One Picture</h2>',
    '<p>Think of Claude Code like a <strong>car</strong>:</p>',
    tbl(['Car part','Claude Code word','What it does'],[
      ['Engine','<strong>Model</strong> (Opus, Sonnet, Haiku)','The AI brain that thinks and writes answers'],
      ['The whole car around the engine','<strong>Harness</strong>','The Claude Code program that connects the brain to your computer'],
      ['Steering wheel, wipers, lights','<strong>Tools</strong>','Actions the AI can take: read a file, edit a file, run a command'],
      ['Seat belt and brakes','<strong>Permissions</strong>','Safety checks &mdash; Claude asks you before risky actions'],
      ['Automatic headlights','<strong>Hooks</strong>','Things that happen automatically when an event occurs'],
      ['Driver&rsquo;s notebook in the glovebox','<strong>CLAUDE.md</strong>','Notes Claude reads every time it starts'],
      ['How much the driver can remember on one trip','<strong>Context window</strong>','How much text Claude can keep in mind at once']
    ]),
    cb('text','  YOU type a prompt\n        |\n        v\n  +------------- HARNESS (Claude Code app) -------------+\n  |  1. Hooks may run   (UserPromptSubmit)               |\n  |  2. Sends prompt + CLAUDE.md + history to the MODEL  |\n  |  3. Model replies: "I want to use the Edit tool"     |\n  |  4. Hooks may run   (PreToolUse)                     |\n  |  5. Permission check -> asks YOU if needed           |\n  |  6. Harness runs the TOOL on your computer           |\n  |  7. Hooks may run   (PostToolUse)                    |\n  |  8. Result goes back to the model -> repeat          |\n  |  9. Model is done -> Hooks may run (Stop)            |\n  +------------------------------------------------------+','How one request flows'),

    '<h2>Every Word, Explained</h2>',
    '<p>Click each word to open it.</p>',

    expd('Harness',
      '<p><strong>Simple meaning:</strong> The harness is the <em>program around the AI</em>. The model only produces text. The harness is what turns that text into real actions: it reads your files, runs commands, shows you diffs, asks for permission, fires hooks and keeps the conversation history.</p>' +
      '<p><strong>Real-life example:</strong> A horse is strong, but you need a <em>harness</em> to connect it to the cart and steer it. The model is the horse; Claude Code is the harness.</p>' +
      '<p><strong>How you use it:</strong> You never call &ldquo;the harness&rdquo; directly &mdash; when you run <code>claude</code> you are starting it. You <em>configure</em> it with settings files and slash commands:</p>' +
      cb('bash','claude              # start the harness in this folder\n/config             # change harness settings (theme, model, etc.)\n/permissions        # see what the harness is allowed to do\n/hooks              # see the hooks the harness will run','Talking to the harness') +
      cal('info','Key idea','Rules in <code>settings.json</code> (permissions, hooks) are enforced by the <strong>harness</strong>, so they always happen. Text in CLAUDE.md is advice for the <strong>model</strong>, which it usually follows but is not forced to.'),
      '&#128663;'),

    expd('Model',
      '<p><strong>Simple meaning:</strong> The AI brain that reads your prompt and decides what to say or do. Claude comes in families such as <strong>Opus</strong> (smartest), <strong>Sonnet</strong> (balanced) and <strong>Haiku</strong> (fastest, cheapest).</p>' +
      '<p><strong>How you use it:</strong></p>' +
      cb('bash','/model              # pick a model inside a session\nclaude --model sonnet   # start with a specific model','Choosing a model'),
      '&#129504;'),

    expd('Agent &amp; Agentic Loop',
      '<p><strong>Simple meaning:</strong> An <em>agent</em> is an AI that does not just answer once &mdash; it works in a loop: <strong>think &rarr; act &rarr; check the result &rarr; act again</strong> until the job is done.</p>' +
      '<p><strong>Real-life example:</strong> A chatbot is like asking a friend for directions. An agent is like a friend who drives you there, notices a closed road, and takes a different route.</p>' +
      '<p><strong>How you use it:</strong> Give Claude a goal plus a way to check success:</p>' +
      cb('bash','claude "Fix the failing login test. Run npm test after each change until all tests pass."','Give the agent a goal and a check'),
      '&#128260;'),

    expd('Tool &amp; Tool Call',
      '<p><strong>Simple meaning:</strong> A <em>tool</em> is one action Claude is allowed to take. A <em>tool call</em> is Claude asking the harness: &ldquo;please run this tool for me&rdquo;.</p>' +
      tbl(['Tool','What it does'],[
        ['<code>Read</code>','Open and read a file'],
        ['<code>Edit</code> / <code>Write</code>','Change a file / create a new file'],
        ['<code>Bash</code>','Run a terminal command (tests, git, npm&hellip;)'],
        ['<code>Glob</code> / <code>Grep</code>','Find files by name / search inside files'],
        ['<code>WebFetch</code> / <code>WebSearch</code>','Read a web page / search the web'],
        ['<code>Task</code> (Agent)','Start a subagent to do part of the work']
      ]) +
      '<p><strong>How you use it:</strong> You do not type tool names &mdash; Claude picks them. But tool names matter when you write <strong>permissions</strong> and <strong>hook matchers</strong> (see below).</p>',
      '&#128295;'),

    expd('Permissions &amp; Permission Modes',
      '<p><strong>Simple meaning:</strong> Permissions decide what Claude may do <em>without asking you</em>. By default Claude asks before editing files or running commands.</p>' +
      tbl(['Mode','What happens'],[
        ['<strong>Default</strong>','Asks before edits and commands'],
        ['<strong>Accept edits</strong>','Edits files without asking, still asks for commands'],
        ['<strong>Plan mode</strong>','Read-only: Claude only researches and writes a plan'],
        ['<strong>Bypass / auto</strong>','Asks rarely or never &mdash; only use in a safe sandbox']
      ]) +
      '<p><strong>How you use it:</strong> Press <kbd>Shift</kbd>+<kbd>Tab</kbd> to cycle modes, or save rules in settings:</p>' +
      '<div class="sfile"><div class="sfile-name">&#128196; .claude/settings.json</div>' +
      cb('json','{\n  "permissions": {\n    "allow": ["Bash(npm test)", "Bash(git status)"],\n    "deny":  ["Read(./.env)", "Bash(rm -rf:*)"]\n  }\n}','settings.json') + '</div>',
      '&#128272;'),

    expd('Hooks',
      '<p><strong>Simple meaning:</strong> A hook is a <strong>&ldquo;when this happens, automatically do that&rdquo;</strong> rule. It is a shell command the harness runs by itself at a certain moment &mdash; Claude does not have to remember to do it.</p>' +
      '<p><strong>Real-life example:</strong> A motion-sensor light. You do not press a switch; it turns on every time someone walks by. A hook can &ldquo;turn on&rdquo; every time Claude edits a file.</p>' +
      tbl(['Hook event','When it fires','Typical use'],[
        ['<code>SessionStart</code>','When a session starts','Load project info, print reminders'],
        ['<code>UserPromptSubmit</code>','When you press Enter on a prompt','Add extra context, block bad prompts'],
        ['<code>PreToolUse</code>','<em>Before</em> a tool runs','Block dangerous commands or protected files'],
        ['<code>PostToolUse</code>','<em>After</em> a tool runs','Auto-format or lint the edited file'],
        ['<code>Notification</code>','When Claude needs your attention','Desktop alert / sound'],
        ['<code>Stop</code>','When Claude finishes answering','Run tests, play a &ldquo;done&rdquo; sound'],
        ['<code>SubagentStop</code>','When a subagent finishes','Log or check the subagent result'],
        ['<code>PreCompact</code>','Before the conversation is compacted','Save a backup of the transcript'],
        ['<code>SessionEnd</code>','When the session ends','Cleanup, write a summary log']
      ]) +
      '<p><strong>How you use it:</strong> Add a <code>hooks</code> block to <code>.claude/settings.json</code>. The <code>matcher</code> says which tool it applies to (e.g. <code>Edit|Write</code>).</p>' +
      '<div class="sfile"><div class="sfile-name">&#128196; .claude/settings.json &mdash; auto-format after every edit</div>' +
      cb('json','{\n  "hooks": {\n    "PostToolUse": [\n      {\n        "matcher": "Edit|Write",\n        "hooks": [\n          { "type": "command", "command": "npx prettier --write ." }\n        ]\n      }\n    ]\n  }\n}','settings.json') + '</div>' +
      '<p>A <code>PreToolUse</code> hook can <strong>block</strong> an action: if the hook script exits with code <code>2</code>, the tool call is stopped and the message the script printed to stderr is shown to Claude.</p>' +
      cb('bash','/hooks     # view and manage your hooks inside Claude Code','Check your hooks') +
      cal('warn','Be careful','Hooks run real shell commands with your user&rsquo;s permissions. Only add hooks you understand. See the <strong>Configuring Hooks</strong> lesson in the Advanced module for a hands-on exercise.'),
      '&#129693;'),

    expd('settings.json (the 3 levels)',
      '<p><strong>Simple meaning:</strong> The settings file where the harness reads your permissions, hooks, model choice and environment variables.</p>' +
      tbl(['File','Who it applies to','Commit to git?'],[
        ['<code>~/.claude/settings.json</code>','You, in every project','No (it is in your home folder)'],
        ['<code>.claude/settings.json</code>','Everyone on this project','Yes &mdash; shared with the team'],
        ['<code>.claude/settings.local.json</code>','Only you, only this project','No &mdash; personal']
      ]) +
      '<p><strong>How you use it:</strong> Edit the JSON yourself, or use <code>/config</code>, <code>/permissions</code> and <code>/hooks</code>, which write to these files for you.</p>',
      '&#9881;&#65039;'),

    expd('Context Window &amp; Tokens',
      '<p><strong>Simple meaning:</strong> The <em>context window</em> is Claude&rsquo;s short-term memory for the current session: your prompts, its answers, the files it read and command output. It is measured in <em>tokens</em> &mdash; small pieces of words (about 3&ndash;4 letters each).</p>' +
      '<p><strong>Real-life example:</strong> A whiteboard. When it is full, you must erase or summarize something before you can write more.</p>' +
      cb('bash','/context    # see how full the context window is\n/compact    # summarize the conversation to free space\n/clear      # wipe the board and start fresh','Managing context') +
      cal('ok','Tip','Start a new task with <code>/clear</code>. Old, unrelated conversation wastes tokens and can confuse Claude.'),
      '&#128203;'),

    expd('CLAUDE.md &amp; Memory',
      '<p><strong>Simple meaning:</strong> Long-term memory. A Markdown file Claude reads at the start of <em>every</em> session &mdash; project rules, commands to run, things to avoid.</p>' +
      cb('bash','/init      # let Claude write a starter CLAUDE.md for your project\n/memory    # open your memory files to edit them','Working with memory'),
      '&#128221;'),

    expd('Slash Commands &amp; Skills',
      '<p><strong>Simple meaning:</strong> A <em>slash command</em> is a shortcut that starts with <code>/</code>. Some are built in (<code>/help</code>, <code>/clear</code>). A <em>skill</em> is your own reusable recipe saved in a file, which also becomes a slash command.</p>' +
      cb('text','.claude/skills/review/SKILL.md   ->   you type  /review','Skill file becomes a command'),
      '&#9889;'),

    expd('Subagent',
      '<p><strong>Simple meaning:</strong> A helper Claude that the main Claude sends off to do one job with its <em>own, separate context window</em>, then reports back a short summary.</p>' +
      '<p><strong>Real-life example:</strong> A manager asking an assistant to &ldquo;go read these 50 files and tell me which one handles login&rdquo;.</p>' +
      cb('bash','/agents    # create and manage custom subagents','Subagents'),
      '&#129302;'),

    expd('MCP (Model Context Protocol)',
      '<p><strong>Simple meaning:</strong> A standard &ldquo;plug&rdquo; that connects Claude to outside services &mdash; GitHub, databases, Jira, Figma &mdash; just like a USB port lets any device connect to your laptop.</p>' +
      cb('bash','claude mcp add --transport http github https://api.githubcopilot.com/mcp/\nclaude mcp list\n/mcp       # inside a session: see connected servers','Adding an MCP server'),
      '&#128268;'),

    expd('Plugin',
      '<p><strong>Simple meaning:</strong> A ready-made bundle that can add skills, subagents, hooks and MCP servers in one install &mdash; like an app from an app store.</p>' +
      cb('bash','/plugin    # browse, install, enable or disable plugins','Plugins'),
      '&#129513;'),

    expd('Plan Mode',
      '<p><strong>Simple meaning:</strong> A &ldquo;think first, touch nothing&rdquo; mode. Claude reads code and writes a plan, but cannot edit files or run changing commands until you approve.</p>' +
      '<p><strong>How you use it:</strong> Press <kbd>Shift</kbd>+<kbd>Tab</kbd> until you see <em>plan mode</em>, then describe the task.</p>',
      '&#128506;&#65039;'),

    expd('Headless Mode (Print Mode)',
      '<p><strong>Simple meaning:</strong> Running Claude <em>without</em> the chat screen &mdash; it does one job, prints the answer and exits. Perfect for scripts and CI/CD.</p>' +
      cb('bash','claude -p "Summarize the changes in this branch"\ngit diff | claude -p "Review this diff for bugs"','Headless examples'),
      '&#128421;&#65039;'),

    expd('Session, Resume &amp; Rewind',
      '<p><strong>Simple meaning:</strong> A <em>session</em> is one conversation. You can come back to an old one, or undo back to an earlier point.</p>' +
      cb('bash','claude --continue   # continue the most recent session\nclaude --resume     # pick an older session from a list\n/rewind             # go back to an earlier point (or press Esc twice)','Sessions'),
      '&#9200;'),

    '<h2>Quick Cheat Table</h2>',
    tbl(['Word','One-line meaning','Where / how'],[
      ['Harness','The Claude Code program around the AI','<code>claude</code>, <code>/config</code>'],
      ['Model','The AI brain','<code>/model</code>'],
      ['Tool','One action Claude can take','Read, Edit, Bash&hellip;'],
      ['Permission','What Claude may do without asking','<kbd>Shift</kbd>+<kbd>Tab</kbd>, <code>/permissions</code>'],
      ['Hook','Auto-run command on an event','<code>.claude/settings.json</code>, <code>/hooks</code>'],
      ['Context window','Short-term memory','<code>/context</code>, <code>/compact</code>'],
      ['CLAUDE.md','Long-term project notes','<code>/init</code>, <code>/memory</code>'],
      ['Skill','Your own slash command','<code>.claude/skills/name/SKILL.md</code>'],
      ['Subagent','Helper with its own context','<code>/agents</code>'],
      ['MCP','Plug for outside services','<code>claude mcp add</code>'],
      ['Plugin','Installable bundle of extras','<code>/plugin</code>'],
      ['Headless','Run once, no chat screen','<code>claude -p</code>']
    ]),
    exbox([
      'Start <code>claude</code> in any project and type <code>/context</code> &mdash; see how much memory is used',
      'Press <kbd>Shift</kbd>+<kbd>Tab</kbd> a few times and watch the permission mode change at the bottom of the screen',
      'Type <code>/hooks</code> to see which hooks (if any) are set up',
      'Ask: <em>&ldquo;Which tools did you use to answer my last question?&rdquo;</em>',
      'Explain the word &ldquo;harness&rdquo; to a friend using the car or horse example'
    ],'Try It: Spot the Words in Action'),
    tryit('ti-compact','Inside Claude Code: your context window is almost full. Summarize the conversation to free up space.',['/compact',/^\/compact\s.+/],'It is a slash command. The word means &ldquo;make smaller&rdquo;.','Conversation compacted — context freed.'),
    quizBlock([
      {q:'What is the "harness" in Claude Code?',opts:['The AI model itself','The program around the model that runs tools, checks permissions and fires hooks','A type of plugin','A git branch'],ans:1,exp:'The model only thinks and writes text; the harness turns that into real actions on your computer.'},
      {q:'What is a hook?',opts:['A prompt you type','A command that runs automatically when an event happens','A kind of model','A file Claude reads at startup'],ans:1,exp:'Hooks are "when this happens, do that" rules configured in settings.json and run by the harness.'},
      {q:'Which hook event can block a tool before it runs?',opts:['PostToolUse','Stop','PreToolUse','SessionEnd'],ans:2,exp:'PreToolUse fires before the tool runs; exiting with code 2 blocks it.'},
      {q:'What does /compact do?',opts:['Deletes your files','Summarizes the conversation to free context-window space','Installs a plugin','Changes the model'],ans:1,exp:'Compacting replaces the long history with a summary so you have room to keep working.'},
      {q:'Which file should hold personal settings you do NOT want to commit?',opts:['.claude/settings.json','CLAUDE.md','.claude/settings.local.json','package.json'],ans:2,exp:'settings.local.json is for you only; settings.json is shared with the team.'}
    ])
   ].join(''); }
  },
  {id:'gs-install', title:'Installation Guide', tags:'install native installer homebrew winget npm setup authentication login api key',
   updated:'2026-12-03',
   goal:'Install Claude Code on your computer and sign in successfully',
   content: function() { return [
    '<h2>What You Need</h2>',
    '<ul><li>A computer running <strong>macOS</strong>, <strong>Linux</strong>, <strong>Windows</strong> or WSL</li><li>A <strong>Claude account on a paid plan</strong> (Pro, Max, Team or Enterprise) <em>or</em> an <strong>Anthropic Console</strong> account with API credits</li><li>A <strong>terminal</strong> (see the next lesson if you have never used one)</li></ul>',
    cal('info','No Node.js needed any more','Older guides tell you to install Node.js and run <code>npm install -g @anthropic-ai/claude-code</code>. That still works but is <strong>deprecated</strong>. The native installer below is simpler and keeps Claude Code updated automatically.'),
    '<h2>Step 1 &mdash; Install Claude Code</h2>',
    '<p>Pick the line for your system and paste it into your terminal:</p>',
    cb('bash','# macOS, Linux or WSL\ncurl -fsSL https://claude.ai/install.sh | bash\n\n# Windows PowerShell\nirm https://claude.ai/install.ps1 | iex','Terminal &mdash; native installer (recommended)'),
    expd('Prefer a package manager?', cb('bash','# macOS (Homebrew)\nbrew install --cask claude-code\n\n# Windows (WinGet)\nwinget install Anthropic.ClaudeCode','Package managers') + '<p>Package-manager installs update through that package manager.</p>'),
    '<h2>Step 2 &mdash; Verify</h2>',
    cb('bash','claude --version','Terminal'),
    tryit('ti-version','Check that Claude Code is installed by printing its version.',['claude --version','claude -v'],'Run the program name, then the flag that prints the version: <code>--version</code>.','2.1.335 (Claude Code)'),
    '<h2>Step 3 &mdash; Sign In</h2>',
    '<p>Run <code>claude</code> for the first time. It opens your browser so you can sign in with your Claude account:</p>',
    cb('bash','claude','Terminal &mdash; first run'),
    '<p>Using API credits instead of a Claude plan? Set your API key as an environment variable:</p>',
    cb('bash','# macOS / Linux\nexport ANTHROPIC_API_KEY="sk-ant-..."\n\n# Windows PowerShell\n$env:ANTHROPIC_API_KEY="sk-ant-..."','Terminal &mdash; API key'),
    cal('warn','Keep Your Key Secret','Never put your API key in code you will commit to GitHub. Use environment variables.'),
    cal('ok','Something not working?','Run <code>claude doctor</code> &mdash; it checks your installation and tells you what to fix. The official setup guide is at <a href="https://code.claude.com/docs/en/setup" target="_blank" rel="noopener noreferrer">code.claude.com/docs/en/setup</a>.'),
    exbox(['Open your terminal','Run the install command for your system','Close and reopen the terminal so the <code>claude</code> command is found','Run <code>claude --version</code> to confirm','Run <code>claude</code> and sign in'],'Hands-On: Install Claude Code'),
    expd('"claude: command not found" after installing','Close the terminal and open a new one so it picks up the updated PATH. If it still fails, run the installer again and read the last lines it prints: they say where <code>claude</code> was installed.'),
    expd('Already installed with npm?','Run <code>claude install</code> to switch to the native installer. Then you can remove the old copy with <code>npm uninstall -g @anthropic-ai/claude-code</code>.'),
    quizBlock([
      {q:'What is the recommended way to install Claude Code today?',opts:['npm install -g','The native installer script','Download a ZIP from GitHub','Build it from source'],ans:1,exp:'The native installer needs no Node.js and updates itself. npm installs are deprecated.'},
      {q:'Which command checks your installation for problems?',opts:['claude fix','claude doctor','claude --repair','claude status'],ans:1},
      {q:'Where should you NOT put your API key?',opts:['In an environment variable','In a .env file that is git-ignored','Hardcoded in source code','In a secrets manager'],ans:2}
    ])
   ].join(''); }
  },
  {id:'gs-terminal', title:'Terminal Basics', tags:'terminal command line cd ls pwd mkdir bash shell navigation',
   goal:'Navigate your computer using the terminal with confidence',
   content: function() { return [
    '<h2>What is the Terminal?</h2>',
    '<p>The terminal (command line) is a text-based way to control your computer. Instead of clicking icons, you type commands.</p>',
    tbl(['OS','How to Open'],[['macOS','Spotlight (Cmd+Space) &rarr; type Terminal &rarr; Enter'],['Windows','Start &rarr; type PowerShell &rarr; Enter'],['Linux','Usually Ctrl+Alt+T']]),
    '<h2>Essential Commands</h2>',
    cb('bash','pwd          # Show current folder\nls           # List files (macOS/Linux)\ndir          # List files (Windows)\ncd folder    # Go into a folder\ncd ..        # Go back one folder\ncd ~         # Go to home folder\nmkdir name   # Create a new folder\nclear        # Clear the screen (cls on Windows)','Terminal &mdash; essential commands'),
    '<h2>Navigation Example</h2>',
    cb('bash','pwd\n# /Users/yourname\n\nls\n# Desktop  Documents  projects\n\ncd projects\nls\n# calculator  portfolio  todo-app\n\ncd todo-app\npwd\n# /Users/yourname/projects/todo-app','Terminal &mdash; navigating folders'),
    cal('info','Tab Completion','Press <strong>Tab</strong> after typing part of a name and the terminal will complete it. Press <strong>Up arrow</strong> to recall previous commands.'),
    tryit('ti-pwd','Show which folder you are in right now.',['pwd'],'It stands for <strong>p</strong>rint <strong>w</strong>orking <strong>d</strong>irectory.','/Users/yourname/projects'),
    tryit('ti-cdup','You are in <code>projects/todo-app</code>. Go back up one folder.',['cd ..','cd ../'],'Use <code>cd</code> with the two-dot shortcut that means &ldquo;the folder above&rdquo;.','(now in /Users/yourname/projects)'),
    exbox(['Open your terminal','Type <code>pwd</code> and press Enter &mdash; see your current location','Type <code>ls</code> (or <code>dir</code>) to see files','Type <code>cd Desktop</code> to go to the Desktop','Type <code>cd ..</code> to go back','Type <code>mkdir claude-practice</code> to create a folder'],'Hands-On: Navigate the Terminal'),
    quizBlock([
      {q:'Which command shows you which folder you are in?',opts:['ls','pwd','cd','mkdir'],ans:1},
      {q:'Which command moves you back one folder level?',opts:['cd home','cd /','cd ..','go back'],ans:2},
      {q:'What key auto-completes folder and file names?',opts:['Enter','Escape','Tab','Ctrl+C'],ans:2}
    ])
   ].join(''); }
  },
  {id:'gs-firstproject', title:'Opening Your First Project', tags:'open project start session interactive mode first time',
   goal:'Start a Claude Code session inside a real project folder',
   content: function() { return [
    '<h2>Start Claude Code in a Project</h2>',
    '<p>Navigate to your project folder, then start Claude Code:</p>',
    cb('bash','cd /path/to/your/project\nclaude','Terminal'),
    '<p>You will see a prompt waiting for input:</p>',
    cb('bash','  Claude Code v2.x\n  Working in: /path/to/project\n\n> ','Claude Code is ready'),
    tryit('ti-start','You are already inside your project folder. Start Claude Code.',['claude'],'Just type the program name and press Enter.','Claude Code v2.x — Working in: ~/projects/todo-app'),
    '<h2>Your First Prompts</h2>',
    cb('bash','> What files are in this project?\n> Give me an overview of what this project does\n> Find any TODO comments in the code','Inside Claude Code'),
    '<h2>Built-in Slash Commands</h2>',
    tbl(['Command','What it does'],[
      ['<code>/help</code>','Show all available commands'],
      ['<code>/clear</code>','Clear the conversation context'],
      ['<code>/status</code>','Show current settings and permissions'],
      ['<code>/exit</code>','Exit Claude Code (or press Ctrl+D)'],
      ['<code>/model</code>','Switch to a different Claude model']
    ]),
    '<h2>Keyboard Shortcuts</h2>',
    tbl(['Shortcut','Action'],[
      ['<code>Ctrl+C</code>','Cancel the current operation'],
      ['<code>Ctrl+D</code>','Exit Claude Code'],
      ['<code>Up Arrow</code>','Previous prompt in history'],
      ['<code>Ctrl+L</code>','Clear the screen']
    ]),
    cal('ok','You are ready!','Once you can open a project and see the prompt, you are ready to move on to the Beginner module.'),
    exbox([
      'Create a folder: <code>mkdir my-first-claude-project</code>',
      'Go into it: <code>cd my-first-claude-project</code>',
      'Create a file: (Mac/Linux) <code>echo "print(1+1)" > hello.py</code>',
      'Start Claude Code: <code>claude</code>',
      'Ask: <code>What files are in this project?</code>',
      'Ask: <code>Explain what hello.py does</code>',
      'Exit with <code>/exit</code>'
    ],'Hands-On: First Session'),
    quizBlock([
      {q:'How do you exit Claude Code?',opts:['Ctrl+Z','/quit','Ctrl+D or /exit','Ctrl+X'],ans:2},
      {q:'What command clears the conversation context?',opts:['/reset','/clear','/new','/flush'],ans:1}
    ])
   ].join(''); }
  }
 ]
},

// MODULE 1: BEGINNER
{id:'beginner', icon:'&#127807;', title:'Beginner', desc:'Prompts, explanations, and simple fixes',
 lessons:[
  {id:'bg-prompts', title:'Writing Your First Prompt', tags:'prompt writing instructions asking questions',
   goal:'Write clear, specific prompts that get useful results from Claude Code',
   content: function() { return [
    '<h2>What Makes a Good Prompt?</h2>',
    '<p>A <strong>prompt</strong> is what you type to Claude Code. The quality of the result depends heavily on how clearly you describe what you want. Good prompts are <strong>specific</strong>, include <strong>context</strong>, and describe the <strong>expected result</strong>.</p>',
    tbl(['Vague Prompt &#10060;','Specific Prompt &#9989;'],[
      ['Fix the bug','The login function in auth.js returns undefined when password is empty. Fix it to return an error message instead.'],
      ['Make it better','Refactor the fetchUser function in api.js to use async/await instead of .then() chaining'],
      ['Add stuff','Add a search bar to the top of the user list that filters by name as the user types']
    ]),
    '<h2>The Anatomy of a Great Prompt</h2>',
    '<ol><li><strong>What</strong> you want to happen</li><li><strong>Where</strong> it should happen (file, function)</li><li><strong>What result</strong> you expect</li></ol>',
    cb('bash','> In utils.js, the formatDate function does not handle\n  invalid dates &mdash; it crashes. Fix it so invalid dates\n  return the string "Invalid date" instead of throwing.','Inside Claude Code &mdash; a complete prompt'),
    '<h2>Useful Prompt Patterns</h2>',
    cb('bash','# Ask Claude to explain before changing\n> Explain what renderCart does before making any changes\n\n# Ask for a plan first\n> What needs to change to add dark mode? Just give me a plan.\n\n# Give a constraint\n> Refactor the user controller, but do not change the function signatures\n\n# Ask Claude to verify\n> Add error handling to fetchProducts, then run the tests','Prompt patterns'),
    exbox([
      'Create <code>math.js</code> with: <code>function add(a,b){return a+b;}</code>',
      'Start Claude Code: <code>claude</code>',
      'Write a vague prompt: <code>improve the math file</code>',
      'Now write a specific one: <code>In math.js, add multiply() and divide() functions. divide() should return null if the divisor is zero.</code>',
      'Compare the two results'
    ],'Hands-On: Compare Prompt Quality'),
    quizBlock([
      {q:'Which is the most effective prompt?',opts:['fix the code','make it work','The login() function in auth.js crashes when password is empty &mdash; make it return an error message','improve everything'],ans:2},
      {q:'What should a good prompt include?',opts:['Only the file name','Only what to change','What to change, where, and what result to expect','Just the error message'],ans:2}
    ])
   ].join(''); }
  },
  {id:'bg-explain', title:'Asking Claude to Explain Code', tags:'explain code understand comments documentation',
   goal:'Use Claude Code to understand unfamiliar code quickly',
   content: function() { return [
    '<h2>Why Ask Claude to Explain Code?</h2>',
    '<p>Reading someone else\'s code can be confusing. Claude Code can explain any file, function, or expression in plain English, saving you hours of guessing.</p>',
    '<h2>Explanation Prompts</h2>',
    cb('bash','# Explain a whole file\n> Explain what server.js does, in plain English\n\n# Explain one function\n> Walk me through the parseQueryString function in utils.js\n\n# Explain a confusing line\n> What does this mean: const { data, ...rest } = response;\n\n# Ask about a pattern\n> I see "middleware" used throughout app.js. What is it?\n\n# Ask about the "why"\n> Why is the database connection wrapped in a try/catch here?','Inside Claude Code'),
    '<h2>Tackling Complex Files</h2>',
    cb('bash','# Step 1 &mdash; get the big picture\n> Give me a one-paragraph summary of auth.js\n\n# Step 2 &mdash; go deeper\n> Explain the verifyToken function in detail\n\n# Step 3 &mdash; connect to the rest\n> Where else in the codebase is verifyToken used?','Step by step understanding'),
    cal('ok','Ask for Analogies','If you are new to coding, ask Claude to use an analogy: "Explain what a callback function is using an everyday analogy."'),
    exbox([
      'Find any code file (or use code from GitHub)',
      'Start Claude Code in that folder',
      'Ask: <code>Give me a one-paragraph overview of what this file does.</code>',
      'Pick the most confusing function',
      'Ask: <code>Explain the [function name] function step by step.</code>',
      'Ask one follow-up question'
    ],'Hands-On: Explain Real Code'),
    quizBlock([
      {q:'What is the best approach for a large, complex file?',opts:['Read every line by yourself','Ask for a full explanation at once','Big picture first, then details','Ask Claude to rewrite it more simply'],ans:2},
      {q:'If an explanation uses technical terms you do not know, what should you do?',opts:['Google each term','Ask Claude to re-explain using simpler words or an analogy','Skip those parts','Assume you will understand later'],ans:1}
    ])
   ].join(''); }
  },
  {id:'bg-review', title:'Reviewing Proposed Changes', tags:'diff review changes approve reject verify security safe',
   goal:'Understand, verify, and safely approve or reject changes Claude proposes',
   content: function() { return [
    '<h2>Claude Shows You What It Will Do</h2>',
    '<p>Before Claude Code edits a file, it shows you a <strong>diff</strong> &mdash; lines starting with <code>+</code> will be added (green), lines starting with <code>-</code> will be removed (red).</p>',
    cb('diff','  function login(email, password) {\n-   if (password === undefined) return;\n+   if (!password) return { error: "Password is required" };\n    return db.authenticate(email, password);\n  }','Diff example'),
    '<h2>What to Check Before Approving</h2>',
    '<ul><li><strong>Does it do what I asked?</strong> Read the changed lines and confirm.</li><li><strong>Does it break anything else?</strong> Look for functions that were renamed or removed.</li><li><strong>Any hardcoded values?</strong> Watch for passwords, API keys, or magic numbers.</li><li><strong>Too many files changed?</strong> A simple bug fix rarely changes 10 files.</li></ul>',
    cal('warn','Always Read the Diff','It is tempting to approve quickly, but always read the diff &mdash; even a brief scan.'),
    tbl(['Action','When to use'],[
      ['Approve (yes/y)','The change looks correct and complete'],
      ['Reject (no/n)','Something is wrong or unclear'],
      ['Ask for a revision','Right idea but not quite &mdash; give more detail'],
      ['Ask for explanation','Want to understand before deciding']
    ]),
    cb('bash','> Before I approve this, explain why you removed the second parameter\n> What else might be affected by this change?\n> Run the existing tests to make sure this does not break anything','Reviewing safely'),
    exbox([
      'Ask Claude to make a small change to any function',
      'Read the diff carefully before approving',
      'Ask: <code>What other parts of the code depend on this function?</code>',
      'If it looks good, approve. If not, give a correction.'
    ],'Hands-On: Review a Change'),
    quizBlock([
      {q:'What does a "+" at the start of a diff line mean?',opts:['A line that will be deleted','A line that will be added','A comment','A conflict'],ans:1},
      {q:'Which is a warning sign when reviewing a diff?',opts:['Change is in one file','Change matches what you asked for','An API key appears in the changed code','The function name matches your description'],ans:2}
    ])
   ].join(''); }
  },
  {id:'bg-bugs', title:'Fixing a Simple Bug', tags:'bug fix error debugging simple problem solve',
   goal:'Describe a bug clearly so Claude Code can find and fix it correctly',
   content: function() { return [
    '<h2>How to Describe a Bug</h2>',
    '<p>To fix a bug effectively, Claude Code needs:</p>',
    '<ol><li><strong>What you expected to happen</strong></li><li><strong>What actually happened</strong> (the error or wrong output)</li><li><strong>How to reproduce it</strong></li></ol>',
    cb('bash','# Weak bug report &#10060;\n> There is a bug in the login page, please fix it\n\n# Strong bug report &#9989;\n> When I submit the login form with correct credentials,\n  it shows a 500 error. I expect it to redirect to /dashboard.\n  Error: "TypeError: Cannot read property \'id\' of null"\n  in auth.js at line 42.','Inside Claude Code'),
    '<h2>Share the Error Message</h2>',
    cb('bash','> The app is crashing with this error:\n  UnhandledPromiseRejection: ReferenceError: db is not defined\n  at getUserById (/src/db/users.js:15:5)\n\nCan you find and fix the cause?','Sharing an error'),
    '<h2>Ask Claude to Explain First</h2>',
    cb('bash','> Explain what is causing this bug and how you plan to fix it, before making any changes','Inside Claude Code'),
    expd('Common Bug Types','<strong>Null/undefined errors:</strong> Something is <code>null</code> when code expects a value.<br><strong>Off-by-one errors:</strong> A loop runs one time too many or few.<br><strong>Async errors:</strong> Code runs before data is ready.<br><strong>Type errors:</strong> A string is used where a number is expected.'),
    exbox([
      'Create a file with an intentional bug (e.g. a function that divides without checking for zero)',
      'Start Claude Code',
      'Describe the bug: expected / actual / steps to reproduce',
      'Ask Claude to explain the bug before fixing it',
      'Review the proposed fix and approve it',
      'Ask Claude to run tests to confirm the fix works'
    ],'Hands-On: Fix a Bug'),
    quizBlock([
      {q:'Which bug description will get the best result?',opts:['Fix my login','Something is broken','The login form crashes with "TypeError: Cannot read id of null" at auth.js line 42 when I submit valid credentials','There is an error on line 42'],ans:2},
      {q:'Why ask Claude to explain the bug before fixing it?',opts:['To slow things down','To confirm Claude understood correctly and to help you learn','Claude cannot fix bugs without explaining first','It is optional and rarely useful'],ans:1}
    ])
   ].join(''); }
  },
  {id:'bg-tests', title:'Running Tests', tags:'tests testing run verify check pass fail jest pytest npm test',
   goal:'Use Claude Code to run your tests and understand the results',
   content: function() { return [
    '<h2>Why Run Tests?</h2>',
    '<p>Tests check that your code does what it is supposed to do. After Claude makes a change, running tests is the fastest way to confirm nothing was accidentally broken.</p>',
    cb('bash','# Run all tests\n> Run the test suite\n\n# Run tests for a specific file\n> Run the tests for the user module\n\n# Run tests after a change\n> Fix the bug in parseDate, then run the tests to verify the fix works\n\n# Interpret results\n> The test output is below &mdash; explain which tests failed and why:\n  [paste test output here]','Inside Claude Code'),
    tbl(['Technology','Command'],[
      ['Node.js / JavaScript','<code>npm test</code>'],
      ['Jest (React etc.)','<code>npx jest</code>'],
      ['Python','<code>python -m pytest</code>'],
      ['Go','<code>go test ./...</code>'],
      ['Rust','<code>cargo test</code>']
    ]),
    cal('info','No Tests Yet?','Ask Claude to write them: <code>Write unit tests for the functions in utils.js</code>. Having tests makes future changes much safer.'),
    cb('bash','> I ran npm test and got this. Explain the failing tests:\n\n  FAIL src/auth.test.js\n    &#10003; should hash password (12ms)\n    &#10007; should return error for empty password (5ms)\n      Expected: { error: "Password required" }\n      Received: undefined','Inside Claude Code'),
    exbox([
      'Ask Claude: <code>Does this project have any tests?</code>',
      'If yes: <code>Run the test suite and tell me if everything passes.</code>',
      'If no: <code>Write a simple unit test for the most important function in this project.</code>',
      'Ask Claude to run the new test to verify it works'
    ],'Hands-On: Run Tests'),
    quizBlock([
      {q:'What is the main reason to run tests after Claude makes a change?',opts:['To look professional','To confirm nothing was accidentally broken','Tests run automatically','To get coverage numbers'],ans:1},
      {q:'What should you do if your project has no tests?',opts:['Skip this step','Ask Claude to write tests for the key functions','Only add tests for new code','Run the app manually'],ans:1}
    ])
   ].join(''); }
  }
 ]
},

// MODULE 2: INTERMEDIATE
{id:'intermediate', icon:'&#9881;&#65039;', title:'Intermediate', desc:'Git, CLAUDE.md, features, and debugging',
 lessons:[
  {id:'im-git', title:'Using Git with Claude Code', tags:'git version control commit diff branch status history',
   goal:'Use Git commands through Claude Code to track, review, and commit your changes safely',
   content: function() { return [
    '<h2>What is Git?</h2>',
    '<p><strong>Git</strong> is a version control system that records every change to your project so you can go back in time, see who changed what, and work on different versions. Claude Code can run Git commands for you and explain what everything means.</p>',
    cb('bash','# See what has changed\n> Run git status and explain what each changed file means\n\n# See exact changes\n> Show me a git diff of all current changes\n\n# Review before committing\n> Review my changes since the last commit &mdash; any problems?\n\n# Commit\n> Commit all changes with a clear commit message\n\n# See history\n> Show the last 5 commits and summarize each one','Inside Claude Code'),
    cb('bash','git status           # What files changed?\ngit diff             # Show what changed line by line\ngit add .            # Stage all changes\ngit commit -m "msg"  # Save staged changes\ngit log --oneline    # See recent history\ngit stash            # Temporarily save uncommitted changes','Git &mdash; essential commands'),
    cal('warn','Always Review Before Committing','Ask: "Review my current changes and tell me if there is anything to fix before committing."'),
    tbl(['Quality','Commit Message Example'],[
      ['&#10060; Poor','stuff, fix, changes'],
      ['&#9989; Good','Fix login crash when password field is empty'],
      ['&#9989; Good','Add search bar to user list page'],
      ['&#9989; Good','Refactor fetchUser to use async/await']
    ]),
    exbox([
      'Make a small change to any file in your project',
      'Ask Claude: <code>Run git status and explain what it shows.</code>',
      'Ask: <code>Show me git diff and explain what changed.</code>',
      'Ask Claude to suggest a commit message',
      'Ask Claude to commit using that message'
    ],'Hands-On: Use Git with Claude'),
    quizBlock([
      {q:'What does "git status" show?',opts:['History of all commits','Which files changed since the last commit','Contents of a file','Who made the last change'],ans:1},
      {q:'What is the purpose of a commit message?',opts:['Required for Git to run','Describes what changed and why','Sets the branch name','Runs tests automatically'],ans:1}
    ])
   ].join(''); }
  },
  {id:'im-claudemd', title:'Creating CLAUDE.md', tags:'CLAUDE.md context instructions project setup persistent memory',
   goal:'Write an effective CLAUDE.md so Claude understands your project without re-explaining every session',
   content: function() { return [
    '<h2>What is CLAUDE.md?</h2>',
    tryit('ti-init','Inside Claude Code: have Claude write a starter CLAUDE.md for your project.',['/init'],'It is a 4-letter slash command, short for &ldquo;initialize&rdquo;.','Analyzing your codebase… Created CLAUDE.md'),
    '<p>CLAUDE.md is a file you create in your project root. Every time you start Claude Code in that folder, it reads CLAUDE.md first. This gives Claude context so you do not have to repeat the same explanations session after session.</p>',
    '<h2>What to Include</h2>',
    '<ul><li><strong>Project overview:</strong> What does this project do, in one paragraph</li><li><strong>Tech stack:</strong> Languages, frameworks, database</li><li><strong>File structure:</strong> Where important things live</li><li><strong>How to run and test:</strong> Commands to start, build, and test</li><li><strong>Conventions:</strong> Naming rules, code style</li><li><strong>Do Not:</strong> Things Claude must NOT do</li></ul>',
    '<h2>CLAUDE.md Example</h2>',
    '<div class="sfile"><div class="sfile-name">&#128196; CLAUDE.md</div>' +
    cb('markdown','# Task Manager App\n\n## Overview\nA task management web app built with Node.js and React.\n\n## Tech Stack\n- Backend: Node.js + Express, port 3001\n- Frontend: React 18, port 3000\n- Database: SQLite (data/tasks.db)\n- Tests: Jest\n\n## How to Run\n- npm run dev    -- Start both frontend and backend\n- npm test       -- Run all tests\n\n## Conventions\n- Use async/await, never .then() chains\n- Component files are PascalCase (TaskList.jsx)\n- Always handle errors explicitly\n\n## Do Not\n- Do not change the database schema without asking\n- Do not use inline styles &mdash; use the CSS modules','CLAUDE.md example') + '</div>',
    cal('ok','Global CLAUDE.md','Create <code>~/.claude/CLAUDE.md</code> for instructions that apply to every project &mdash; your preferred coding style, language preferences, etc.'),
    cb('bash','> Look at this project and write a CLAUDE.md file for it. Include the tech stack, structure, how to run it, and any coding conventions you observe.','Inside Claude Code'),
    exbox([
      'Start Claude Code in a project you have been working on',
      'Ask: <code>Analyze this project and write a CLAUDE.md for it.</code>',
      'Review the generated file and add a "Do Not" section',
      'Close and reopen Claude Code &mdash; it will read CLAUDE.md automatically',
      'Ask: <code>Based on CLAUDE.md, what do you know about this project?</code> &mdash; verify it understood'
    ],'Hands-On: Create CLAUDE.md'),
    quizBlock([
      {q:'When does Claude Code read CLAUDE.md?',opts:['Only when you tell it to','Every time you start a session in that folder','Only for the first session','When you use the /context command'],ans:1},
      {q:'What belongs in the "Do Not" section?',opts:['What you want Claude to do','Constraints and boundaries Claude must respect','The project description','The tech stack'],ans:1}
    ])
   ].join(''); }
  },
  {id:'im-features', title:'Breaking Down a Feature', tags:'feature development plan milestones steps implementation',
   goal:'Plan and implement a feature in manageable steps',
   content: function() { return [
    '<h2>Why Plan Before You Code?</h2>',
    '<p>Asking Claude to implement a large feature all at once often produces messy results. Breaking work into steps gives you better code, easier reviews, and the ability to course-correct at each stage.</p>',
    cb('bash','# Ask for a plan &mdash; no code yet\n> I want to add user auth (register, login, logout) to this\n  Express app. Give me a step-by-step plan. No code yet.\n\n# Refine the plan\n> Good plan. For step 3 (JWT tokens), use httpOnly cookies\n  instead of localStorage. Update the plan.\n\n# Then execute step by step\n> Now implement step 1: create the User model and database table.','Inside Claude Code'),
    cb('bash','# After each step:\n> Run the tests for the User model.\n\n# Fix anything, then move on:\n> Step 1 looks good. Now implement step 2: the register endpoint.\n\n# Keep the loop going:\n> Run all tests again. If everything passes, move to step 3.','Iterating through steps'),
    cal('info','The Plan Will Change','As you implement, you will discover things the plan did not account for. Update the plan as you go: "The plan needs to change slightly &mdash; here is why."'),
    cb('bash','> Remind me of the original plan and show which steps are done vs remaining\n\n> Add a "Work In Progress" section to CLAUDE.md describing the auth feature plan','Inside Claude Code'),
    exbox([
      'Think of a small feature to add (e.g. a "clear all" button, a sort option)',
      'Ask Claude: <code>I want to add [feature]. Give me a step-by-step plan. No code yet.</code>',
      'Review the plan and add any missing steps or constraints',
      'Ask Claude to implement step 1 only',
      'Review the diff, run any tests, then continue to step 2'
    ],'Hands-On: Plan and Build a Feature'),
    quizBlock([
      {q:'Why ask for a plan before writing code?',opts:['It wastes time','It clarifies direction and catches design mistakes early','Claude cannot write code without a plan','Plans are required by CLAUDE.md'],ans:1},
      {q:'What should you do between feature implementation steps?',opts:['Nothing, just keep going','Delete the previous step and redo it','Review the diff and run tests before continuing','Ask for the full feature at once'],ans:2}
    ])
   ].join(''); }
  },
  {id:'im-debug', title:'Debugging Failed Commands', tags:'debug error failed command output problem fix diagnose',
   goal:'Diagnose and fix errors when Claude Code commands fail',
   content: function() { return [
    '<h2>When Commands Fail</h2>',
    '<p>Sometimes a command fails &mdash; a build error, a failing test, an npm install problem. This is normal. The key is to read the output carefully and give Claude the full error.</p>',
    cb('bash','# Always paste the complete error output\n> The build failed with this error. Can you fix it?\n\n  Error: Cannot find module \'./utils/format\'\n  Require stack:\n  - /src/api/users.js\n\n# Or ask Claude to run and diagnose directly\n> Run npm run build and fix any errors that appear','Inside Claude Code'),
    tbl(['Error Type','What It Usually Means','What to Ask'],[
      ['Module not found','A file or package is missing or misnamed','Find where this module should come from and fix the import'],
      ['Permission denied','The command needs elevated privileges','How do I run this without sudo?'],
      ['Port already in use','Another process is using the port','Find the process using port 3000 and help me stop it'],
      ['ENOENT: no such file','A file path is wrong','The file path in this error seems wrong &mdash; find the correct path']
    ]),
    cal('info','Ask to Diagnose, Not Just Fix','Instead of just "fix this error", try "What is causing this error and what should I do about it?" Understanding errors helps you avoid them next time.'),
    cb('bash','# 1. Reproduce\n> Run npm test and show me the output\n\n# 2. Understand\n> Explain what this error means and what is likely causing it\n\n# 3. Fix\n> Fix the most likely cause\n\n# 4. Verify\n> Run npm test again to confirm the fix worked','The debugging loop'),
    exbox([
      'Create a file with an intentional error (import a module that does not exist)',
      'Ask Claude to run a command that will trigger the error',
      'Paste the error and ask: <code>Explain what this error means.</code>',
      'Ask Claude to fix the error',
      'Run the command again to confirm it succeeds'
    ],'Hands-On: Debug an Error'),
    quizBlock([
      {q:'What is most important to include when asking Claude to fix an error?',opts:['The name of the file','The full error message and stack trace','The line number','The date and time'],ans:1},
      {q:'What is the last step of a good debugging loop?',opts:['Reading the error message','Understanding the cause','Fixing the error','Running the command again to verify the fix'],ans:3}
    ])
   ].join(''); }
  }
 ]
},

// MODULE 3: ADVANCED
{id:'advanced', icon:'&#128293;', title:'Advanced', desc:'Skills, plugins, subagents, hooks, and MCP',
 lessons:[
  {id:'adv-skills', title:'Creating Custom Skills', tags:'skill slash command custom create SKILL.md .claude/skills',
   goal:'Create your own skill (custom slash command) that Claude can run on demand',
   content: function() { return [
    '<h2>What is a Skill?</h2>',
    '<p>A <strong>skill</strong> is a custom slash command you create for Claude Code. Skills let you define reusable workflows &mdash; once written, you just type the slash command and Claude runs the entire workflow.</p>',
    '<ul><li><strong>Project skills:</strong> <code>.claude/skills/</code> inside your project (available only there)</li><li><strong>Global skills:</strong> <code>~/.claude/skills/</code> (available in every project)</li></ul>',
    cb('bash','mkdir -p .claude/skills\ntouch .claude/skills/review.md','Terminal &mdash; create skill'),
    '<div class="sfile"><div class="sfile-name">&#128196; .claude/skills/review.md</div>' +
    cb('markdown','# review\n\nReview the current working branch for code quality issues.\n\n## Instructions\n\n1. Run `git diff main` to see all changes on this branch.\n2. For each changed file, check for:\n   - Logic errors or unhandled edge cases\n   - Security issues (SQL injection, XSS, hardcoded secrets)\n   - Code style inconsistencies\n   - Missing error handling\n3. Report findings grouped by severity: Critical, Warning, Suggestion.\n4. For each finding, include the file name, line number, and a recommended fix.\n\n## Expected output\nA formatted report. End with: "X critical, Y warnings, Z suggestions."','Skill file') + '</div>',
    cb('bash','# Start Claude Code, then type:\n/review','Inside Claude Code &mdash; running the skill'),
    cal('ok','Skill Names','The first heading in the skill file becomes the slash command name. Keep it short and verb-based: <code>/review</code>, <code>/test</code>, <code>/document</code>.'),
    exbox([
      'Create the directory: <code>mkdir -p .claude/skills</code>',
      'Create <code>.claude/skills/summarize.md</code>',
      'Write a skill that: (1) looks at git diff, (2) summarizes what changed, (3) suggests a commit message',
      'Start Claude Code and run <code>/summarize</code>',
      'Verify the skill ran the workflow correctly'
    ],'Hands-On: Write Your First Skill'),
    quizBlock([
      {q:'What file format is a skill written in?',opts:['JSON','YAML','Markdown (.md)','JavaScript'],ans:2},
      {q:'Where do you put a skill to make it project-specific?',opts:['~/.claude/skills/','In the project root','.claude/skills/ inside the project','Anywhere'],ans:2}
    ])
   ].join(''); }
  },
  {id:'adv-plugins', title:'Installing and Managing Plugins', tags:'plugins install manage npm marketplace browse enable disable',
   goal:'Find, install, use, and safely manage Claude Code plugins',
   content: function() { return [
    '<h2>What is a Plugin?</h2>',
    '<p>Plugins are npm packages that extend Claude Code. A plugin can add new skills, connect Claude to external tools via MCP, or change default settings for your team.</p>',
    cb('bash','claude plugins list                              # Browse available plugins\nclaude plugins search github                    # Search by keyword\nclaude plugins install @anthropic-ai/plugin-github  # Install\nclaude plugins installed                        # See installed plugins\nclaude plugins update @anthropic-ai/plugin-github   # Update\nclaude plugins disable @anthropic-ai/plugin-github  # Disable (keep installed)\nclaude plugins remove @anthropic-ai/plugin-github   # Remove entirely','Terminal &mdash; plugin commands'),
    cal('warn','Check Before You Install','(1) Check who published it &mdash; prefer official @anthropic-ai plugins. (2) Read what permissions it requests. (3) Check its GitHub activity.'),
    tbl(['Plugin Content','Example'],[
      ['Skills (slash commands)','<code>/pr-review</code>, <code>/deploy-check</code>'],
      ['MCP server connections','Connect to GitHub API, your database'],
      ['Default settings','Shared team preferences'],
      ['Hooks','Auto-run checks before every commit']
    ]),
    exbox([
      'Run <code>claude plugins list</code> to browse',
      'Find one that interests you and check its documentation',
      'Install it: <code>claude plugins install [name]</code>',
      'Start Claude Code and test one of the new skills',
      'Run <code>claude plugins installed</code> to confirm'
    ],'Hands-On: Install a Plugin'),
    expd('No Plugin Available? Use a Skill Instead','If you cannot install plugins, create skills manually in <code>.claude/skills/</code>. Skills give you most of what a plugin provides for simple workflows.'),
    quizBlock([
      {q:'What should you check before installing a plugin?',opts:['Nothing, all are safe','Publisher, permissions, and activity level','Only its star count','Only its version'],ans:1},
      {q:'What is the difference between disabling and removing a plugin?',opts:['No difference','Disabling keeps it installed but inactive; removing deletes it','Disabling deletes settings; removing keeps them','Removing is temporary'],ans:1}
    ])
   ].join(''); }
  },
  {id:'adv-subagents', title:'Working with Subagents', tags:'subagent parallel agent spawn task complex multi',
   goal:'Understand when and how Claude Code uses subagents for complex tasks',
   content: function() { return [
    '<h2>What is a Subagent?</h2>',
    '<p>A <strong>subagent</strong> is a separate Claude instance that Claude Code can spawn to work on a task in parallel or in isolation. Claude decides when to use them &mdash; you do not usually manage them directly.</p>',
    '<h2>When Claude Uses Subagents</h2>',
    '<ul><li><strong>Parallel research:</strong> "Find all usages of this function across the whole codebase"</li><li><strong>Specialized tasks:</strong> One subagent writes tests while another writes documentation</li><li><strong>Isolated experiments:</strong> Try a risky refactor without touching the original</li></ul>',
    cal('info','Context Isolation','Subagents start fresh &mdash; they do not share the main conversation history. This prevents one task from interfering with another.'),
    cb('bash','# Ask for parallel analysis\n> Search the entire codebase for all places where user input is\n  used without validation, then give me a consolidated report\n\n# Ask for split work\n> Write unit tests for auth.js and integration docs for the auth\n  API at the same time\n\n# Research-then-implement\n> First research all files that need to change to add dark mode,\n  then implement the changes one file at a time','Subagent-friendly prompts'),
    '<h2>Explicit Subagent Usage in Skills</h2>',
    '<div class="sfile"><div class="sfile-name">&#128196; .claude/skills/deep-review.md</div>' +
    cb('markdown','# deep-review\n\nUse a subagent to independently audit the codebase for security issues.\n\n## Instructions\n\nSpawn an Agent to audit the codebase without being influenced by\nthe current conversation context. The agent should:\n1. Search all files for common vulnerabilities\n2. Check for hardcoded credentials\n3. Report back with file paths and line numbers','Skill using subagent') + '</div>',
    quizBlock([
      {q:'What is the main advantage of a subagent starting fresh?',opts:['It is faster','It prevents one task from polluting another','It uses less memory','It accesses different files'],ans:1},
      {q:'Which task would most benefit from a subagent?',opts:['Renaming one variable','Searching all 200 files for security issues','Explaining one function','Running a single test'],ans:1}
    ])
   ].join(''); }
  },
  {id:'adv-hooks', title:'Configuring Hooks', tags:'hooks automation settings.json events automatic trigger before after',
   goal:'Use hooks to automatically run commands at key moments in your workflow',
   content: function() { return [
    '<h2>What are Hooks?</h2>',
    '<p>Hooks are shell commands that run automatically when specific events happen in Claude Code. For example, run your linter after every file is saved, or run tests after every commit. Hooks are configured in <code>.claude/settings.json</code>.</p>',
    tbl(['Event','When it fires'],[
      ['<code>PostToolUse</code>','After Claude uses any tool (like Edit or Bash)'],
      ['<code>PreToolUse</code>','Before Claude uses a tool (can block it)'],
      ['<code>Stop</code>','When Claude finishes a response']
    ]),
    '<div class="sfile"><div class="sfile-name">&#128196; .claude/settings.json</div>' +
    cb('json','{\n  "hooks": {\n    "PostToolUse": [\n      {\n        "matcher": "Edit",\n        "hooks": [\n          {\n            "type": "command",\n            "command": "npm run lint --silent"\n          }\n        ]\n      }\n    ]\n  }\n}','settings.json') + '</div>',
    cal('warn','Hooks Run Shell Commands','Only add hooks you understand. A poorly written hook can cause unexpected side effects or slow Claude down.'),
    '<h2>Practical Use Cases</h2>',
    '<ul><li>Auto-lint after every file edit</li><li>Auto-format code (prettier, black) after every save</li><li>Run a type-check after edits to TypeScript files</li><li>Log all tool use to a file for auditing</li></ul>',
    exbox([
      'Create <code>.claude/settings.json</code> in your project',
      'Add a hook that runs <code>echo "File saved!"</code> after every Edit tool use',
      'Start Claude Code and ask it to edit any file',
      'You should see "File saved!" appear after the edit',
      'Replace the echo with <code>npm run lint</code> if you have a lint script'
    ],'Hands-On: Create a Hook'),
    quizBlock([
      {q:'In which file do you configure hooks?',opts:['CLAUDE.md','package.json','.claude/settings.json','.hookrc'],ans:2},
      {q:'What is the PostToolUse hook event?',opts:['Fires before Claude does anything','Fires after Claude uses a tool (Edit, Bash, etc.)','Fires when you type a prompt','Fires when you exit'],ans:1}
    ])
   ].join(''); }
  },
  {id:'adv-mcp', title:'MCP Integrations', tags:'MCP model context protocol server tools integration external github database mcp.json claude mcp add',
   updated:'2026-12-03',
   goal:'Understand MCP and how to connect Claude Code to external tools and services',
   content: function() { return [
    '<h2>What is MCP?</h2>',
    '<p><strong>MCP</strong> (Model Context Protocol) is an open standard that lets Claude connect to external tools and data sources. MCP servers are the plugs; Claude Code is the socket. Each plug gives Claude new capabilities.</p>',
    '<ol><li>An <strong>MCP server</strong> runs on your machine (or remotely)</li><li>You register it with <code>claude mcp add</code> (or in a <code>.mcp.json</code> file)</li><li>The server exposes <strong>tools</strong> that Claude can call</li><li>Claude calls these tools as part of answering your prompts</li></ol>',
    '<h2>Add a Server from the Terminal</h2>',
    cb('bash','# A local server (everything after -- is the command that starts it)\nclaude mcp add filesystem -- npx -y @modelcontextprotocol/server-filesystem /your/project\n\n# A remote server over HTTP\nclaude mcp add --transport http my-server https://example.com/mcp\n\n# Share it with your team (writes .mcp.json in the project)\nclaude mcp add --scope project filesystem -- npx -y @modelcontextprotocol/server-filesystem .\n\n# See what is connected\nclaude mcp list','Terminal'),
    '<p>Inside a session, <code>/mcp</code> shows each server&rsquo;s status and lets you sign in to servers that need it.</p>',
    '<div class="sfile"><div class="sfile-name">&#128196; .mcp.json (project scope, safe to commit)</div>' +
    cb('json','{\n  "mcpServers": {\n    "github": {\n      "command": "npx",\n      "args": ["-y", "@modelcontextprotocol/server-github"],\n      "env": { "GITHUB_TOKEN": "${GITHUB_TOKEN}" }\n    }\n  }\n}','.mcp.json') + '</div>',
    tryit('ti-mcplist','In your terminal, list the MCP servers Claude Code is connected to.',['claude mcp list'],'Start with <code>claude mcp</code>, then the word that means &ldquo;show them all&rdquo;.','filesystem: npx -y @modelcontextprotocol/server-filesystem — ✓ Connected'),
    tbl(['MCP Server','What Claude Can Do'],[
      ['GitHub MCP','Read/create issues, PRs, check CI status'],
      ['Filesystem MCP','Enhanced file access with specific paths'],
      ['Database MCP','Query your database, describe tables'],
      ['Slack MCP','Read messages, search channels'],
      ['Web Search MCP','Search the web and fetch pages']
    ]),
    cal('info','Find MCP Servers','The official list is at the Model Context Protocol GitHub repository. Many popular tools already have community-built MCP servers.'),
    exbox([
      'Think: what external tool would most help Claude work on your project?',
      'Find the MCP server for that tool',
      'Add it with <code>claude mcp add &lt;name&gt; -- &lt;command&gt;</code>',
      'Run <code>claude mcp list</code> to check it connected',
      'Start Claude Code and ask a question that uses the new server',
      'Example with GitHub: <code>What are the open issues in this repo?</code>'
    ],'Hands-On: Connect an MCP Server'),
    quizBlock([
      {q:'What does MCP stand for?',opts:['Multi-Claude Processing','Model Context Protocol','Machine Connection Plugin','Modular Claude Plugin'],ans:1},
      {q:'Which file shares project MCP servers with your team?',opts:['CLAUDE.md','package.json','.mcp.json','~/.npmrc'],ans:2,exp:'<code>claude mcp add --scope project</code> writes the server to <code>.mcp.json</code>, which you commit so teammates get it too.'}
    ])
   ].join(''); }
  }
 ]
},

// MODULE 4: SKILLS & PLUGINS DEEP DIVE
{id:'skills-plugins', icon:'&#129329;', title:'Skills & Plugins Deep Dive', desc:'Create, discover, and choose the right tool',
 lessons:[
  {id:'sp-understanding', title:'Understanding Skills', tags:'skills overview slash commands discover categories workflows',
   goal:'Know what skills are, where they come from, and how to organize them',
   content: function() { return [
    '<h2>Skills in Detail</h2>',
    '<p>A skill is a Markdown file that tells Claude how to perform a specific, repeatable task. When you type a slash command like <code>/review</code>, Claude reads the matching skill file and follows the instructions inside it.</p>',
    '<h2>Where Skills Come From</h2>',
    '<ol><li><strong>Built-in skills:</strong> Claude Code ships with built-in commands (<code>/help</code>, <code>/clear</code>, etc.)</li><li><strong>Your own skills:</strong> Skills you write in <code>.claude/skills/</code> or <code>~/.claude/skills/</code></li><li><strong>Plugin skills:</strong> Skills installed as part of a plugin package</li></ol>',
    cal('info','Teaching Note','The skill categories below are conceptual groupings for learning purposes &mdash; not built-in categories in Claude Code.'),
    tbl(['Category','Example Skills','What They Do'],[
      ['Code Review','<code>/review</code>, <code>/security-check</code>','Analyze quality, find bugs and vulnerabilities'],
      ['Testing','<code>/test</code>, <code>/coverage</code>','Run tests, write missing tests, interpret results'],
      ['Documentation','<code>/document</code>, <code>/changelog</code>','Generate or update docs and changelogs'],
      ['Git Workflows','<code>/commit</code>, <code>/pr</code>','Summarize changes, create commits or PRs'],
      ['Project Setup','<code>/scaffold</code>, <code>/env-check</code>','Initialize projects, verify environment']
    ]),
    '<h2>How Claude Discovers Skills</h2>',
    '<p>Claude Code scans these locations at startup:</p>',
    '<ol><li><code>~/.claude/skills/</code> (global)</li><li><code>.claude/skills/</code> in the current project</li><li>Skills installed via plugins</li></ol>',
    quizBlock([
      {q:'Which of these is a source of skills?',opts:['Only official Anthropic skills','Skills you write, plugin-installed, and built-in','Only npm packages','Only those listed in CLAUDE.md'],ans:1},
      {q:'Where do project-specific skills go?',opts:['skills/','~/.claude/skills/','.claude/skills/','src/skills/'],ans:2}
    ])
   ].join(''); }
  },
  {id:'sp-create', title:'Creating a Skill &mdash; Full Walkthrough', tags:'skill walkthrough create write exercise SKILL.md example',
   goal:'Write a complete, working skill from scratch and verify it runs',
   content: function() { return [
    '<h2>What We Are Building</h2>',
    '<p>We will create a <code>/daily-review</code> skill that runs each morning before you start coding. It checks recent changes, failing tests, and TODO comments, then suggests what to work on.</p>',
    '<h2>Step 1 &mdash; Create the Folder</h2>',
    cb('bash','mkdir -p .claude/skills','Terminal'),
    '<h2>Step 2 &mdash; Write the Skill File</h2>',
    '<div class="sfile"><div class="sfile-name">&#128196; .claude/skills/daily-review.md</div>' +
    cb('markdown','# daily-review\n\nRun a morning code review to get oriented before starting work.\n\n## Instructions\n\n1. Run `git log --oneline -10` to see the last 10 commits.\n   Summarize recent work in 2-3 sentences.\n\n2. Run `git status` to check for uncommitted changes.\n   Describe them and ask whether to commit, stash, or ignore.\n\n3. Search for TODO and FIXME comments across all source files.\n   List them with file name and line number.\n\n4. If a test command is defined in package.json or CLAUDE.md,\n   run the tests. Report pass/fail counts.\n\n5. Suggest 2-3 concrete tasks to focus on today, in priority order.\n\n## Expected output\n- Recent Activity (2-3 sentences)\n- Uncommitted Changes (or "None")\n- TODOs / FIXMEs (list or "None found")\n- Test Status (pass/fail or "No tests")\n- Suggested Focus (2-3 prioritized tasks)','daily-review.md') + '</div>',
    '<h2>Step 3 &mdash; Verify Discovery</h2>',
    cb('bash','> What skills are available? Can you see a daily-review skill?','Inside Claude Code'),
    '<h2>Step 4 &mdash; Run the Skill</h2>',
    cb('bash','/daily-review','Inside Claude Code'),
    expd('Skill File Structure Reference',
      '<strong>Required:</strong> A <code># title</code> heading (becomes the slash command).<br>' +
      '<strong>Recommended:</strong> Short description after the title.<br>' +
      '<strong>Recommended:</strong> <code>## Instructions</code> section with numbered steps.<br>' +
      '<strong>Optional:</strong> <code>## Expected output</code> section to guide formatting.'
    ),
    exbox([
      'Create <code>.claude/skills/my-skill.md</code>',
      'Write a skill that: (1) counts changed files, (2) summarizes changes in plain English, (3) suggests a one-line commit message',
      'Start Claude Code and confirm the skill is visible',
      'Run your skill with <code>/my-skill</code>',
      'Refine the instructions if output is not quite right'
    ],'Hands-On: Build Your Skill'),
    quizBlock([
      {q:'What is the effect of the first heading (# title) in a skill file?',opts:['Just documentation','Becomes the slash command name','Sets the skill category','Runs automatically'],ans:1},
      {q:'What should you do if a skill does not produce the output you wanted?',opts:['Delete the file and start over','Edit the Instructions section and run it again','Install a plugin instead','It is not possible to improve a skill'],ans:1}
    ])
   ].join(''); }
  },
  {id:'sp-plugins', title:'Understanding Plugins', tags:'plugins npm marketplace contents safety evaluate',
   goal:'Know what plugins contain, how the marketplace works, and how to evaluate a plugin safely',
   content: function() { return [
    '<h2>Plugins in Depth</h2>',
    '<p>Plugins are npm packages specifically designed to extend Claude Code. They can contain multiple types of content bundled together.</p>',
    tbl(['Content Type','Description','Example'],[
      ['Skills','New slash commands pre-configured for the plugin','<code>/github-review</code>'],
      ['MCP Server','Connection to an external service or API','GitHub API, Linear API'],
      ['Settings','Default configuration for the plugin features','Preferred model, hook config'],
      ['Hooks','Automation on specific events','Auto-label PRs, format on save']
    ]),
    '<h2>How the Marketplace Works</h2>',
    '<p>Plugins are discovered via the npm registry. The <code>claude plugins list</code> command queries for packages tagged with specific keywords. Official Anthropic plugins are under the <code>@anthropic-ai</code> npm scope.</p>',
    '<h2>How to Evaluate a Plugin Safely</h2>',
    '<ol><li><strong>Publisher:</strong> Is it from <code>@anthropic-ai</code> or a reputable company?</li><li><strong>Permissions:</strong> What tools does it request? A simple skill plugin should not need network access.</li><li><strong>Source code:</strong> Good plugins are open source.</li><li><strong>Activity:</strong> When was the last update?</li><li><strong>Downloads:</strong> High downloads + recent activity = trusted community choice.</li></ol>',
    cal('err','Malicious Plugins Exist','The same rules that apply to npm packages apply to plugins. Never install from an untrusted source.'),
    quizBlock([
      {q:'Which scope indicates an official Anthropic plugin?',opts:['@claude/','@official/','@anthropic-ai/','@anthropic/'],ans:2},
      {q:'Which is a warning sign when evaluating a plugin?',opts:['High download count','Recent updates','Anonymous publisher with no source code','Many issues being actively resolved'],ans:2}
    ])
   ].join(''); }
  },
  {id:'sp-choose', title:'Choosing the Right Feature', tags:'comparison choose when to use CLAUDE.md skills plugins subagents hooks MCP',
   goal:'Know when to use CLAUDE.md, skills, plugins, subagents, hooks, or MCP',
   content: function() { return [
    '<h2>Feature Comparison</h2>',
    tbl(['Feature','What it is','Best for','Scope'],[
      ['<strong>CLAUDE.md</strong>','A project briefing file Claude reads at startup','Always-on context: stack, conventions, constraints','<span class="badge b-blue">Project</span>'],
      ['<strong>Skills</strong>','Custom slash commands defined in Markdown','Repeatable workflows you run on demand','<span class="badge b-green">Project / Global</span>'],
      ['<strong>Plugins</strong>','npm packages that extend Claude Code','Third-party integrations, team-shared configs','<span class="badge b-purple">Project / Global</span>'],
      ['<strong>Subagents</strong>','Separate Claude instances spawned by Claude','Parallel work, large codebase analysis, isolation','<span class="badge b-amber">Runtime</span>'],
      ['<strong>Hooks</strong>','Shell commands that fire on specific events','Automatic actions (lint on save, test on commit)','<span class="badge b-blue">Project / Global</span>'],
      ['<strong>MCP</strong>','Protocol connecting Claude to external tools','External APIs, databases, services (GitHub, Slack)','<span class="badge b-purple">Project / Global</span>']
    ]),
    '<h2>Decision Guide</h2>',
    tbl(['Situation','Use This'],[
      ['Claude keeps forgetting how my project is set up','CLAUDE.md'],
      ['I run the same long prompt every day','Skill'],
      ['My whole team needs the same Claude setup','Plugin or shared CLAUDE.md'],
      ['I want Claude to lint after every file edit','Hook'],
      ['I want Claude to read my GitHub issues','MCP (GitHub server)'],
      ['I want Claude to analyze 500 files at once','Subagent']
    ]),
    cal('info','These Features Compose','Use them together. A plugin might add an MCP server AND several skills. A CLAUDE.md might reference skills. Build up gradually.'),
    quizBlock([
      {q:'You want Claude to auto-run prettier after every file edit. Which feature do you use?',opts:['Skill','MCP','Hook','CLAUDE.md'],ans:2},
      {q:'Your team needs Claude to query the company database. Which feature enables this?',opts:['A skill file','MCP server','CLAUDE.md','A subagent'],ans:1},
      {q:'You run the same code review prompt every morning. Best solution?',opts:['Keep typing it','Create a /review skill','Add a hook','Install any plugin'],ans:1}
    ])
   ].join(''); }
  }
 ]
},

// MODULE 5: FINAL PROJECT
{id:'final-project', icon:'&#127942;', title:'Final Project', desc:'Build a Student Assignment Tracker',
 lessons:[
  {id:'fp-plan', title:'Milestone 1 &mdash; Plan the Features', tags:'final project plan features capstone assignment tracker',
   goal:'Plan your Assignment Tracker app by listing all features and writing a spec',
   content: function() {
    var msData = [
      {id:'ms-plan',n:1,t:'Plan the Features',d:'Write a project spec and feature list'},
      {id:'ms-starter',n:2,t:'Create the Starter App',d:'Scaffold the project files'},
      {id:'ms-claudemd',n:3,t:'Add CLAUDE.md',d:'Give Claude project context'},
      {id:'ms-implement',n:4,t:'Implement Features',d:'Build all required functionality'},
      {id:'ms-debug',n:5,t:'Debug a Seeded Bug',d:'Find and fix an introduced bug'},
      {id:'ms-skill',n:6,t:'Create a Review Skill',d:'Build a /review skill for your project'},
      {id:'ms-plugin',n:7,t:'Plugin Exercise',d:'Install or simulate a plugin'}
    ];
    var msHtml = '<ul class="ms-list">' + msData.map(function(m) {
      var done = !!milestones[m.id];
      return '<li class="ms-item' + (done?' done':'') + '" id="ms-' + m.id + '">' +
        '<div class="ms-num">' + (done ? '&#10003;' : m.n) + '</div>' +
        '<div class="ms-body"><h4>' + m.t + '</h4><p>' + m.d + '</p></div>' +
        '<span class="ms-chk" role="button" tabindex="0" aria-label="Toggle milestone complete" onclick="togMS(\'' + m.id + '\')" title="Toggle complete">' + (done ? '&#9989;' : '&#11036;') + '</span>' +
        '</li>';
    }).join('') + '</ul>';
    return [
      '<h2>What You Are Building</h2>',
      '<p>You will use Claude Code to build a <strong>Student Assignment Tracker</strong> &mdash; a simple web app that helps students manage their homework.</p>',
      '<h2>Required Features</h2>',
      '<ul><li>Add a new assignment with a title, due date, and subject</li><li>View all assignments in a list</li><li>Mark an assignment as complete</li><li>Filter by status: All / Pending / Completed</li><li>Delete an assignment</li></ul>',
      '<p><strong>Tech choice:</strong> Plain HTML/CSS/JavaScript is fine, or any framework you know.</p>',
      '<h2>Your Progress</h2>',
      msHtml,
      exbox([
        'Ask Claude: <code>I want to build a Student Assignment Tracker. Help me write a one-page project spec covering: features list, tech stack, file structure, and data model for an assignment.</code>',
        'Review the specification Claude generates',
        'Add or remove anything you want',
        'Save it as <code>spec.md</code>',
        'Mark this milestone complete (click the checkbox above)'
      ],'Milestone 1 Exercise'),
      quizBlock([{q:'What is the purpose of planning before coding?',opts:['It wastes time','It clarifies scope and catches design problems early','Claude requires a plan file','Only needed for large teams'],ans:1}])
    ].join('');
   }
  },
  {id:'fp-starter', title:'Milestone 2 &mdash; Create the Starter App', tags:'scaffold starter app files create index html css javascript',
   goal:'Generate the initial project file structure using Claude Code',
   content: function() { return [
    '<h2>Scaffolding with Claude</h2>',
    cb('bash','> Create the initial file structure for my Student Assignment Tracker.\n  Use plain HTML, CSS, and JavaScript (no frameworks).\n  Create these files:\n  - index.html (header, filter buttons, task list area, and an Add form)\n  - style.css (clean, mobile-friendly styles)\n  - app.js (empty with a comment describing what it will do)\n  Read spec.md first to understand the full requirements.','Inside Claude Code'),
    '<h2>What to Check</h2>',
    '<ul><li>All files were created</li><li>index.html links to style.css and app.js correctly</li><li>The HTML structure makes sense (header, main, form)</li><li>The CSS gives a clean starting point</li></ul>',
    exbox([
      'Make sure <code>spec.md</code> exists from Milestone 1',
      'Run the prompt above in Claude Code',
      'Open <code>index.html</code> in your browser &mdash; does it look reasonable?',
      'Ask: <code>Review the HTML structure and tell me if anything is missing for our feature list.</code>',
      'Mark this milestone complete'
    ],'Milestone 2 Exercise'),
    quizBlock([{q:'What is "scaffolding" in software development?',opts:['Building all features at once','Creating the initial empty file and folder structure','Writing tests first','Drawing a diagram'],ans:1}])
   ].join(''); }
  },
  {id:'fp-claudemd', title:'Milestone 3 &mdash; Add CLAUDE.md', tags:'CLAUDE.md project context assignment tracker instructions',
   goal:'Create a CLAUDE.md that gives Claude the context it needs to work on your app',
   content: function() { return [
    cb('bash','> Look at all the files in this project and generate a CLAUDE.md for it.\n  Include: project description, tech stack, file structure, how to run it,\n  the data model for an assignment object, and coding conventions.\n  Also add a "Do Not" section with constraints for this project.','Inside Claude Code'),
    '<h2>Suggested CLAUDE.md Sections</h2>',
    '<ul><li><strong>Project overview</strong> &mdash; one paragraph</li><li><strong>Tech stack</strong> &mdash; vanilla HTML/CSS/JS, no build step</li><li><strong>Data model</strong> &mdash; assignment fields: id, title, subject, dueDate, completed, createdAt</li><li><strong>How to run</strong> &mdash; just open index.html in a browser</li><li><strong>Storage</strong> &mdash; localStorage</li><li><strong>Do Not</strong> &mdash; do not add a build step, do not add frameworks</li></ul>',
    exbox([
      'Ask Claude to generate a first draft of CLAUDE.md',
      'Review it and add the data model section manually',
      'Add a "Do Not" section with 2-3 constraints',
      'Close and reopen Claude Code &mdash; it will read CLAUDE.md automatically',
      'Ask: <code>Based on CLAUDE.md, what do you know about this project?</code>',
      'Mark this milestone complete'
    ],'Milestone 3 Exercise'),
    quizBlock([{q:'How do you verify Claude is using your CLAUDE.md correctly?',opts:['Check the file size','Ask Claude to summarize what it knows about the project','Run npm test','Look at git log'],ans:1}])
   ].join(''); }
  },
  {id:'fp-implement', title:'Milestone 4 &mdash; Implement Features', tags:'implement features add assignment filter mark complete localStorage',
   goal:'Build all required features of the Assignment Tracker step by step',
   content: function() { return [
    '<h2>Implementation Order</h2>',
    cb('bash','# Feature 1: Data store\n> Implement a data module in app.js using localStorage.\n  An assignment has: id, title, subject, dueDate, completed, createdAt.\n  Implement: loadAssignments(), saveAssignments(), addAssignment(),\n  deleteAssignment(), toggleComplete().\n\n# Feature 2: Render the list\n> Write renderList() that displays assignments in #assignment-list.\n  Show title, subject, due date. Overdue assignments in red.\n\n# Feature 3: Add form\n> Wire up the add-assignment form. On submit, call addAssignment()\n  with form values, then re-render and clear the form.\n\n# Feature 4: Filter buttons\n> Implement All / Pending / Completed filter buttons.\n  Highlight the active filter. Re-render on filter change.\n\n# Feature 5: Delete\n> Add a delete button to each card. Confirm, then remove and re-render.','Inside Claude Code &mdash; implementation prompts'),
    exbox([
      'Implement Feature 1. Test in browser console: <code>addAssignment({title:"Test",subject:"Math",dueDate:"2026-12-31"})</code>',
      'Implement Feature 2. Reload &mdash; you should see the test assignment.',
      'Implement Feature 3. Submit the add form.',
      'Implement Features 4 and 5.',
      'Full flow test: add &rarr; filter &rarr; complete &rarr; delete.',
      'Mark this milestone complete'
    ],'Milestone 4 Exercise'),
    quizBlock([{q:'Why test each feature before implementing the next?',opts:['Not necessary','Bugs stay isolated and are easier to fix','Browser requires all features to load','Claude requires testing between steps'],ans:1}])
   ].join(''); }
  },
  {id:'fp-debug', title:'Milestone 5 &mdash; Debug a Seeded Bug', tags:'debug bug fix seeded intentional error find',
   goal:'Find and fix an intentional bug introduced into your assignment tracker',
   content: function() { return [
    '<h2>The Exercise</h2>',
    '<p>Ask Claude to introduce a subtle bug, then try to find and fix it yourself using Claude as a debugging assistant rather than the solver. This builds real debugging skills.</p>',
    cb('bash','> Introduce one subtle bug into the assignment tracker &mdash; something\n  that causes a feature to behave incorrectly but would not cause an\n  obvious crash. Do not tell me what the bug is. I will try to find it.\n  After I find it, tell me if I am correct.','Inside Claude Code'),
    '<h2>Debugging Approach</h2>',
    '<ol><li>Test every feature manually in the browser</li><li>Note anything that behaves differently than expected</li><li>Narrow down which file and function contains the problem</li><li>Describe what you found to Claude and ask for confirmation</li></ol>',
    cb('bash','# When you think you found it\n> I think the bug is in toggleComplete &mdash; it updates the data\n  but does not call renderList() after, so the UI does not refresh.\n  Is that the bug you introduced?\n\n# Ask for a hint if stuck after 10 minutes\n> Give me a hint about which feature is affected, without telling\n  me the specific problem.','Inside Claude Code'),
    exbox([
      'Ask Claude to introduce a bug (use the prompt above)',
      'Test every feature: add, complete, delete, filter, reload the page',
      'Find the broken behavior',
      'Identify the file and function where the bug lives',
      'Tell Claude what you think the bug is and ask for confirmation',
      'Fix the bug yourself (or ask Claude after you have identified it)',
      'Mark this milestone complete'
    ],'Milestone 5 Exercise'),
    quizBlock([{q:'Why find the bug yourself before asking Claude to fix it?',opts:['It is faster than asking','It builds debugging intuition that makes you a better developer','Claude cannot fix bugs it introduced','You need to find it first for Claude to understand'],ans:1}])
   ].join(''); }
  },
  {id:'fp-skill', title:'Milestone 6 &mdash; Create a Review Skill', tags:'skill review create custom final project assignment tracker',
   goal:'Build a custom /review skill tailored for the Assignment Tracker project',
   content: function() { return [
    cb('bash','> Look at the current state of this project and write a\n  .claude/skills/review.md skill file for it. The skill should:\n  1. Check all JS functions for missing error handling\n  2. Verify localStorage calls are wrapped in try/catch\n  3. Check for hardcoded values that should be constants\n  4. Verify all event listeners are properly set up\n  5. Report findings with file names and line numbers\n  6. End with: "X issues found &mdash; Y critical, Z minor"','Inside Claude Code'),
    cb('bash','# Run the skill\n/review\n\n# If it misses something, refine it\n> Edit the review skill to also check that all assignment IDs\n  are generated using a unique method, not just Math.random()','Inside Claude Code'),
    exbox([
      'Ask Claude to draft the review.md skill file',
      'Review and add any checks specific to your implementation',
      'Run <code>/review</code>',
      'Fix any issues the skill finds',
      'Run <code>/review</code> again &mdash; it should report fewer issues',
      'Mark this milestone complete'
    ],'Milestone 6 Exercise'),
    quizBlock([{q:'What is the advantage of a project-specific skill over a generic one?',opts:['Project skills are faster','They include checks specific to your codebase and architecture','Project skills are free','No difference'],ans:1}])
   ].join(''); }
  },
  {id:'fp-plugin', title:'Milestone 7 &mdash; Plugin Exercise', tags:'plugin install exercise final project optional simulate',
   goal:'Install and use a plugin, or simulate one with skills if unavailable',
   content: function() { return [
    '<h2>Option A &mdash; Install a Plugin</h2>',
    cb('bash','claude plugins list\nclaude plugins install @anthropic-ai/plugin-github\n# Then try:\n> What open issues are in this repository?','Terminal + Claude Code'),
    '<h2>Option B &mdash; Simulate with Skills</h2>',
    '<p>Create multiple skills that together simulate what a plugin would provide:</p>',
    cb('bash','> Create two skill files:\n  1. .claude/skills/generate-docs.md &mdash; reads all JS files\n     and writes JSDoc comments for every public function\n  2. .claude/skills/check-docs.md &mdash; checks whether all public\n     functions have documentation and reports any that do not','Inside Claude Code'),
    cal('ok','Capstone Complete!','After all 7 milestones you have: planned and built a real app, written a CLAUDE.md, debugged a real bug, created a custom skill, and worked with plugins.'),
    '<h2>Self-Assessment Rubric</h2>',
    tbl(['Skill','Ask yourself'],[
      ['Prompting','Can I write specific prompts that work on the first try most of the time?'],
      ['Review','Do I read diffs carefully before approving changes?'],
      ['CLAUDE.md','Do my projects have CLAUDE.md files that save setup time?'],
      ['Git','Am I committing regularly with meaningful messages?'],
      ['Skills','Have I turned any repeated workflow into a skill?'],
      ['Debugging','Can I diagnose errors before asking Claude to just "fix it"?']
    ]),
    '<h2>Extension Challenge</h2>',
    '<p>Add one optional feature: dark mode toggle, sort by due date/subject, export to CSV, priority levels (high/medium/low), or a progress bar showing completion percentage.</p>',
    exbox([
      'Complete Option A or Option B above',
      'Complete the Self-Assessment Rubric honestly',
      'If any row has a "No", spend 15 minutes practicing that skill',
      'Mark this milestone complete &mdash; you are done!'
    ],'Milestone 7 Exercise'),
    quizBlock([{q:'Which skill from this course do you want to practice more?',opts:['Writing prompts','Reading diffs','Creating skills','All feel solid &mdash; time to build!'],ans:3}])
   ].join(''); }
  }
 ]
}

,
{id:'real-world', icon:'&#127758;', title:'Real World Workflows', desc:'CI/CD, code reviews, refactoring, and team workflows',
 lessons:[
  {id:'rw-cicd', title:'Claude Code in CI/CD Pipelines', tags:'CI CD pipeline github actions automation test deploy headless print max-turns',
   updated:'2026-12-03',
   goal:'Learn how to run Claude Code headlessly inside CI/CD pipelines for automated code review and fixes',
   content: function() { return [
    '<h2>Running Claude Code Non-Interactively</h2>',
    '<p>Claude Code can run in <strong>headless mode</strong> inside automated pipelines &mdash; no terminal, no interaction.</p>',
    cb('bash','# Basic headless usage\nclaude --print "Review this diff for bugs" < diff.txt\n\n# With a specific task\nclaude --print "Fix all TypeScript errors" --allowedTools Edit,Read\n\n# Pipe output to a file\nclaude --print "Generate tests for src/auth.ts" > tests/auth.test.ts','Headless Mode'),
    '<h2>GitHub Actions Example</h2>',
    cb('yaml','name: AI Code Review\non: [pull_request]\njobs:\n  review:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - name: Install Claude Code\n        run: |\n          curl -fsSL https://claude.ai/install.sh | bash\n          echo "$HOME/.local/bin" >> "$GITHUB_PATH"\n      - name: Run Claude Review\n        env:\n          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}\n        run: |\n          claude --print "Review this PR for bugs and style issues" \\\n            --allowedTools "Read,Glob,Grep" --max-turns 5','CI/CD Pipeline'),
    cal('info','There is an official GitHub Action','Anthropic publishes <a href="https://github.com/anthropics/claude-code-action" target="_blank" rel="noopener noreferrer">anthropics/claude-code-action</a>. It installs Claude Code for you, lets people mention <code>@claude</code> in issues and pull requests, and posts the results as comments. Use it instead of the hand-written steps above when you can.'),
    tryit('ti-print','Ask Claude to summarize README.md in one go, without opening an interactive session.',[/^claude\s+(-p|--print)\s+(".+"|'.+')$/],'Use the flag that prints the answer and exits (<code>-p</code> or <code>--print</code>), then your request in quotes.','README.md describes a todo app with…'),
    '<h2>Key Flags for Automation</h2>',
    tbl(['Flag','Purpose'],
      [['<code>--print</code>','Output response to stdout instead of interactive mode'],
       ['<code>--allowedTools</code>','Whitelist only specific tools for safety'],
       ['<code>--model</code>','Choose the model: an alias such as <code>sonnet</code> or <code>opus</code>, or a full model ID'],
       ['<code>--max-turns</code>','Stop after this many agent turns, so a run cannot loop forever'],
       ['<code>--max-budget-usd</code>','Stop once the run has spent this many dollars'],
       ['<code>--output-format json</code>','Print machine-readable JSON for the next step of your pipeline']]),
    quizBlock([
      {q:'Which flag makes Claude Code run non-interactively in a pipeline?',opts:['--silent','--print','--batch','--ci'],ans:1,exp:'--print outputs the result to stdout and exits without interactive prompts.'},
      {q:'What environment variable must be set for Claude Code in CI?',opts:['CLAUDE_KEY','API_KEY','ANTHROPIC_API_KEY','CC_TOKEN'],ans:2,exp:'ANTHROPIC_API_KEY is required for Claude Code to authenticate with the Anthropic API.'}
    ])
   ].join(''); }
  },
  {id:'rw-review', title:'AI-Powered Code Reviews', tags:'code review pull request PR diff feedback quality',
   goal:'Use Claude Code to review pull requests and get structured feedback on code quality',
   content: function() { return [
    '<h2>Reviewing a Pull Request</h2>',
    '<p>Claude Code excels at structured code review. Give it context about what to look for.</p>',
    cb('bash','# Review staged changes\ngit diff --staged | claude --print "Review this for: bugs, security issues, missing tests, and style"\n\n# Review a specific file\nclaude "Review src/auth.ts for security vulnerabilities"\n\n# Compare branches\ngit diff main...feature/login | claude --print "What are the risks in this change?"','Code Review Commands'),
    '<h2>Writing a Review Prompt</h2>',
    '<p>Structure your review requests for best results:</p>',
    cb('text','Review this code and check for:\n1. Logic bugs or edge cases\n2. Security vulnerabilities (SQL injection, XSS, auth bypass)\n3. Missing error handling\n4. Performance issues\n5. Test coverage gaps\n6. Style / naming inconsistencies\n\nReturn findings as: [CRITICAL] [WARNING] [SUGGESTION]','Structured Review Prompt'),
    '<h2>Auto-fix Mode</h2>',
    cb('bash','# Ask Claude to fix what it finds\nclaude "Review and fix all issues in src/utils.ts"\n\n# Review then confirm before fixing\nclaude "List every bug in this file, then ask me which ones to fix"','Auto-fix'),
    quizBlock([
      {q:'Best way to get Claude to review a specific PR diff?',opts:['Copy-paste the code','git diff | claude --print "review"','Open a new session','Use the GUI'],ans:1,exp:'Piping git diff output to claude --print gives Claude the exact changes to review.'},
      {q:'What prefix makes a review finding most urgent?',opts:['[NOTE]','[TODO]','[CRITICAL]','[FYI]'],ans:2,exp:'[CRITICAL] signals something that must be fixed before merging.'}
    ])
   ].join(''); }
  },
  {id:'rw-refactor', title:'Large-Scale Refactoring', tags:'refactor rename extract method refactoring large codebase',
   goal:'Apply Claude Code to safely refactor large codebases with multi-file edits and verification',
   content: function() { return [
    '<h2>Refactoring Strategy with Claude Code</h2>',
    '<p>Large refactors need a plan. Use Claude Code&rsquo;s multi-step abilities.</p>',
    cb('bash','# Step 1: Understand the scope\nclaude "Find all usages of the User class across the codebase"\n\n# Step 2: Plan the refactor\nclaude "I want to rename User to Account. What files need to change?"\n\n# Step 3: Execute with verification\nclaude "Rename User to Account in all files. After each file, run: npx tsc --noEmit"','Refactor in Steps'),
    '<h2>Safe Refactoring Patterns</h2>',
    '<ul><li><strong>One file at a time:</strong> Ask Claude to change one file and verify before the next</li><li><strong>Run tests after each step:</strong> Include test commands in your instructions</li><li><strong>Use git checkpoints:</strong> Commit working states so you can roll back</li><li><strong>Write tests first:</strong> Ask Claude to write tests before refactoring</li></ul>',
    cb('bash','# Write tests first, then refactor\nclaude "Write tests for the current UserService, then refactor it to use the Repository pattern"\n\n# Incremental rename with git checkpoints\nclaude "Rename authMiddleware to verifyToken in auth.ts only. Then run: npm test"','Safe Patterns'),
    '<h2>CLAUDE.md for Refactors</h2>',
    '<p>Add a <code>REFACTOR.md</code> file (reference it in CLAUDE.md) with the target architecture so Claude always knows the goal.</p>',
    quizBlock([
      {q:'What is the safest way to do a large rename refactor?',opts:['Change all files at once','One file at a time with tests','Ask Claude to guess','Rename manually'],ans:1,exp:'Incremental changes with verification after each step prevents introducing new bugs.'},
      {q:'Why write tests BEFORE refactoring?',opts:['Tests slow Claude down','Tests verify behavior is preserved after the refactor','Tests are not needed','To impress your team'],ans:1,exp:'Tests act as a safety net — they confirm the refactor did not break existing behavior.'}
    ])
   ].join(''); }
  }
 ]
}

]; // end MODULES

// ── Glossary ──────────────────────────────────────────────────────────
var GLOSSARY = [
  {t:'Agent', d:'A system that can take multi-step actions autonomously to accomplish a goal. Claude Code is an agentic tool.'},
  {t:'CLAUDE.md', d:'A Markdown file in a project (or globally) that Claude Code reads at startup for project context, conventions, and constraints.'},
  {t:'Diff', d:'A display showing what will be added (+) and removed (-) in a file edit. Always review the diff before approving a change.'},
  {t:'Hook', d:'A shell command configured in settings.json that runs automatically when a specific event happens (e.g. after a file is edited).'},
  {t:'MCP (Model Context Protocol)', d:'An open standard that lets Claude connect to external tools and data sources via MCP servers.'},
  {t:'npm', d:'Node Package Manager &mdash; used to install JavaScript packages including Claude Code itself.'},
  {t:'Plugin', d:'An npm package that extends Claude Code with new skills, MCP connections, settings, or hooks.'},
  {t:'Prompt', d:'The text instruction you type to Claude Code. Good prompts are specific: they describe what, where, and the expected result.'},
  {t:'Scaffold', d:'Generating an initial empty project file structure before writing any real logic.'},
  {t:'Skill', d:'A custom slash command for Claude Code, defined in a Markdown file. Skills automate repeatable workflows.'},
  {t:'Slash command', d:'A command starting with / typed inside Claude Code. Examples: /help, /clear, /review (custom).'},
  {t:'Subagent', d:'A separate Claude instance spawned by Claude Code to handle a task in parallel or in isolation.'},
  {t:'Terminal', d:'A text-based interface for interacting with your computer by typing commands. Also called the command line or shell.'},
  {t:'Version control', d:'A system (usually Git) that records every change to a project so you can review history and revert mistakes.'},
  {t:'API key', d:'A secret credential that authenticates your requests to the Anthropic API. Never commit it to source control.'},
  {t:'Commit', d:'A saved snapshot of code changes in Git, with a message describing what changed and why.'},
  {t:'Lint', d:'Running a tool that checks code for style issues and potential bugs without executing it.'},
  {t:'Environment variable', d:'A value stored in your shell session (not in code) used to configure applications without hardcoding sensitive values.'},
  {t:'Harness', d:'The Claude Code program around the AI model. It sends your prompt to the model, runs the tools the model asks for, checks permissions, fires hooks and keeps the conversation history.'},
  {t:'Model', d:'The AI brain (e.g. Opus, Sonnet, Haiku) that reads your prompt and decides what to do. Switch with /model.'},
  {t:'Tool', d:'One action Claude can take through the harness, such as Read, Edit, Write, Bash, Grep or WebFetch.'},
  {t:'Permission mode', d:'Controls what Claude may do without asking: default, accept edits, plan mode, or bypass. Cycle with Shift+Tab.'},
  {t:'Context window', d:'Claude&rsquo;s short-term memory for the current session, measured in tokens. Check with /context, free space with /compact.'},
  {t:'Token', d:'A small piece of text (roughly 3&ndash;4 characters) that models read and write. Context size and cost are measured in tokens.'},
  {t:'Plan mode', d:'A read-only mode where Claude researches and writes a plan but cannot change files until you approve.'},
  {t:'Headless mode', d:'Running Claude without the interactive screen using claude -p "prompt". Used in scripts and CI/CD.'}
];

// ── Cheat Sheet ───────────────────────────────────────────────────────
var CHEAT_SHEET = [
  {section:'Starting Claude Code', rows:[
    ['claude','Start an interactive session in the current folder'],
    ['claude "your prompt"','Run a single prompt without entering interactive mode'],
    ['claude --version','Show the installed Claude Code version'],
    ['claude --help','Show all flags and options']
  ]},
  {section:'Inside Claude Code', rows:[
    ['/help','List all available slash commands'],
    ['/clear','Clear the conversation context'],
    ['/status','Show current settings, model, and permissions'],
    ['/model','Switch to a different Claude model'],
    ['/exit or Ctrl+D','Exit Claude Code'],
    ['Ctrl+C','Cancel the current operation'],
    ['Up arrow','Recall previous prompt from history']
  ]},
  {section:'Skills', rows:[
    ['mkdir -p .claude/skills','Create the skills directory'],
    ['/skill-name','Run a skill (e.g. /review)'],
    ['~/.claude/skills/','Global skills (all projects)'],
    ['.claude/skills/','Project-specific skills']
  ]},
  {section:'Plugins', rows:[
    ['claude plugins list','Browse available plugins'],
    ['claude plugins install <name>','Install a plugin'],
    ['claude plugins installed','List installed plugins'],
    ['claude plugins update <name>','Update a plugin'],
    ['claude plugins disable <name>','Disable without removing'],
    ['claude plugins remove <name>','Uninstall a plugin']
  ]},
  {section:'Configuration Files', rows:[
    ['CLAUDE.md','Project context file (or ~/.claude/CLAUDE.md for global)'],
    ['.claude/settings.json','Project settings: hooks, MCP servers, permissions'],
    ['~/.claude/settings.json','Global settings applied to all projects']
  ]}
];

// ── Troubleshooting ───────────────────────────────────────────────────
var TROUBLESHOOTING = [
  {q:'npm install fails with EACCES permission error',
   a:'On macOS/Linux try: <code>sudo npm install -g @anthropic-ai/claude-code</code><br>Better: use <strong>nvm</strong> to install Node.js without needing sudo.'},
  {q:'"claude" is not recognized after installing',
   a:'Close your terminal and open a new one. The PATH update does not take effect in the current session.'},
  {q:'Authentication fails or API key is not being read',
   a:'Make sure the environment variable is set in the same terminal. Mac/Linux: <code>echo $ANTHROPIC_API_KEY</code>. If empty, add it to your shell profile (~/.zshrc or ~/.bashrc).'},
  {q:'Claude Code seems to ignore my CLAUDE.md',
   a:'Make sure the file is named exactly <code>CLAUDE.md</code> (all caps) and is in the root folder where you run <code>claude</code>. Restart the session after editing.'},
  {q:'My skill is not showing up as a slash command',
   a:'Check: (1) The file is in <code>.claude/skills/</code>. (2) It ends in <code>.md</code>. (3) The first line is a <code># heading</code>. (4) You started Claude Code after creating the file.'},
  {q:'Claude made a change I did not want &mdash; how do I undo it?',
   a:'With Git: <code>git checkout -- filename</code> to revert a file. Without Git: ask Claude "Revert the last change you made to [filename]." Always use Git for version control.'},
  {q:'Claude Code is running very slowly',
   a:'Try: (1) Add a <code>.claudeignore</code> file to exclude node_modules, dist, .git. (2) Ask Claude to work on specific files. (3) Use <code>/clear</code> to reset context if the conversation is very long.'},
  {q:'A hook is not running after I configured it',
   a:'Check: (1) The JSON in settings.json is valid. (2) The event name is exactly right (PostToolUse, Stop). (3) The command works manually. (4) You restarted Claude Code after editing settings.json.'},
  {q:'Claude is making changes I did not ask for',
   a:'Be more specific: "Only change the login function in auth.js &mdash; do not modify any other files." Add constraints in CLAUDE.md too.'},
  {q:'I get "context limit reached" errors in long sessions',
   a:'Use <code>/clear</code> to reset context. For large tasks, break into separate shorter sessions. A detailed CLAUDE.md means you do not need to re-explain after clearing.'}
];


// ── Error safety net ──────────────────────────────────────────────────
window.onerror = function(msg, src, line) {
  document.getElementById('content').innerHTML =
    '<div style="padding:2rem;font-family:sans-serif">' +
    '<h2 style="color:#dc2626">JavaScript Error</h2>' +
    '<p>' + msg + '</p><p style="color:#64748b">Line ' + line + '</p>' +
    '</div>';
};

// ── Helpers ──────────────────────────────────────────────────────────
var _codes = {};
var currentLessonId = '';
var currentModId = '';

// XP / Streak / Badges / Features v2
var xpData      = JSON.parse(localStorage.getItem('cc-xp')         || '{"total":0,"level":1}');
var earnedBadges= JSON.parse(localStorage.getItem('cc-badges')     || '[]');
var bookmarks   = JSON.parse(localStorage.getItem('cc-bookmarks')  || '[]');
var leaderboard = JSON.parse(localStorage.getItem('cc-leaderboard')|| '[]');

// XP
function awardXP(amount){
  xpData.total+=amount;
  var nl=Math.floor(xpData.total/500)+1;
  if(nl>xpData.level){xpData.level=nl;toast('🎉 Level up! You are now Level '+nl+'!');}
  localStorage.setItem('cc-xp',JSON.stringify(xpData));
  updateXPUI();
}
function updateXPUI(){
  var lbl=document.getElementById('xpLbl');
  var fill=document.getElementById('xpFill');
  if(lbl) lbl.textContent='Lv.'+xpData.level+' · '+xpData.total+'XP';
  if(fill) fill.style.width=((xpData.total%500)/500*100)+'%';
}

// Streak
function initStreak(){
  var today=new Date().toDateString();
  var yest=new Date(Date.now()-86400000).toDateString();
  var sd=JSON.parse(localStorage.getItem('cc-streak')||'{"count":0,"last":""}');
  if(sd.last===today){/* same day */}
  else if(sd.last===yest){sd.count++;}
  else{sd.count=1;}
  sd.last=today;
  localStorage.setItem('cc-streak',JSON.stringify(sd));
  var el=document.getElementById('streakBadge');
  if(el) el.innerHTML='🔥 '+sd.count+' day'+(sd.count!==1?'s':'');
}
function getStreak(){
  return JSON.parse(localStorage.getItem('cc-streak')||'{"count":0}').count;
}

// Badges
var BADGES=[
  {id:'first-step', ico:'🐣',name:'First Step',    desc:'Complete your first lesson',         chk:function(){return completedLessons()>=1;}},
  {id:'quiz-5',     ico:'🧠',name:'Quiz Starter',  desc:'Answer 5 quiz questions correctly',  chk:function(){return getCorrectAnswers()>=5;}},
  {id:'quiz-master',ico:'🧠',name:'Quiz Master',   desc:'Answer 20 quiz questions correctly', chk:function(){return getCorrectAnswers()>=20;}},
  {id:'halfway',    ico:'🏃',name:'Halfway There', desc:'Complete 50% of all lessons',        chk:function(){return completedLessons()>=totalLessons()/2;}},
  {id:'streak-3',   ico:'🔥',name:'Dedicated',     desc:'Maintain a 3-day streak',            chk:function(){return getStreak()>=3;}},
  {id:'streak-7',   ico:'🔥',name:'On Fire',       desc:'Maintain a 7-day streak',            chk:function(){return getStreak()>=7;}},
  {id:'note-taker', ico:'📝',name:'Note Taker',    desc:'Write notes on 3 lessons',           chk:function(){return getNoteCount()>=3;}},
  {id:'bookmarker', ico:'🔖',name:'Bookmarker',    desc:'Bookmark 3 lessons',                 chk:function(){return bookmarks.length>=3;}},
  {id:'graduate',   ico:'🎓',name:'Graduate',      desc:'Complete every lesson in the course',chk:function(){return completedLessons()>=totalLessons();}}
];
function checkBadges(){
  var newOnes=[];
  BADGES.forEach(function(b){
    if(earnedBadges.indexOf(b.id)<0 && b.chk()){earnedBadges.push(b.id);newOnes.push(b);}
  });
  if(newOnes.length){
    localStorage.setItem('cc-badges',JSON.stringify(earnedBadges));
    newOnes.forEach(function(b,i){setTimeout(function(){badgeToast(b);},i*1200);});
    renderBadgesGrid();
  }
}
function badgeToast(b){
  var tc=document.getElementById('tc');
  var t=document.createElement('div');
  t.className='toast';
  t.innerHTML=b.ico+' <strong>Badge: '+b.name+'</strong><br><span style="font-size:.78rem;color:var(--txm)">'+b.desc+'</span>';
  tc.appendChild(t);
  setTimeout(function(){t.style.opacity='0';t.style.transition='opacity .3s';setTimeout(function(){t.remove();},300);},4000);
}
function renderBadgesGrid(){
  var grid=document.getElementById('badgesGrid');if(!grid)return;
  grid.innerHTML=BADGES.map(function(b){
    var earned=earnedBadges.indexOf(b.id)>=0;
    return '<div class="badge-card '+(earned?'earned':'locked')+'">'+'<span class="badge-ico">'+b.ico+'</span>'+'<div class="badge-name">'+b.name+'</div>'+'<div class="badge-desc">'+b.desc+'</div>'+(earned?'<div style="font-size:.7rem;color:#f59e0b;margin-top:.3rem">✓ Earned</div>':'')+'</div>';
  }).join('');
}
function getCorrectAnswers(){
  var state=JSON.parse(localStorage.getItem('cc-quiz')||'{}');var n=0;
  Object.keys(state).forEach(function(k){var ls=state[k];Object.keys(ls).forEach(function(qi){if(ls[qi].ok)n++;});});
  return n;
}
function getNoteCount(){
  var n=0;for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.startsWith('cc-note-')&&(localStorage.getItem(k)||'').trim())n++;}return n;
}


// Quiz score
function checkQuizScore(qItem){
  var quiz=qItem.closest('.quiz');if(!quiz)return;
  var items=quiz.querySelectorAll('.q-item');
  var allDone=items.length&&Array.from(items).every(function(it){return it.querySelector('.q-opt.disabled');});
  if(!allDone)return;
  var correct=Array.from(items).filter(function(it){return !it.querySelector('.q-opt.wrong');}).length;
  var pct=Math.round(correct/items.length*100);
  var cls=pct===100?'perfect':pct>=60?'good':'retry';
  var msg=pct===100?'🏆 Perfect! '+correct+'/'+items.length+' correct':pct>=60?'👍 '+correct+'/'+items.length+' correct — good job!':'💪 '+correct+'/'+items.length+' — review and try again';
  var sc=quiz.querySelector('.quiz-score');
  if(!sc){sc=document.createElement('div');quiz.appendChild(sc);}
  sc.className='quiz-score '+cls;sc.innerHTML=msg;
  awardXP(pct===100?20:5);checkBadges();
}

// Page fade
function fadeNav(fn){
  var el=document.getElementById('content');
  if(!el){fn();return;}
  el.classList.add('fading');
  setTimeout(function(){fn();setTimeout(function(){el.classList.remove('fading');},30);},180);
}

// Bookmarks
function toggleBookmark(lesId,modId){
  var idx=bookmarks.findIndex(function(b){return b.lesId===lesId;});
  if(idx>=0){bookmarks.splice(idx,1);toast('Bookmark removed');}
  else{bookmarks.push({lesId:lesId,modId:modId});toast('🔖 Lesson bookmarked! +5 XP');awardXP(5);}
  localStorage.setItem('cc-bookmarks',JSON.stringify(bookmarks));
  var btn=document.getElementById('bmBtn');
  if(btn){var bm=bookmarks.some(function(b){return b.lesId===lesId;});btn.classList.toggle('bookmarked',bm);btn.innerHTML=bm?'★':'☆';}
  checkBadges();
}
function showBookmarks(){
  if(!bookmarks.length){toast('No bookmarks yet — bookmark a lesson first.');return;}
  var list=bookmarks.map(function(b){
    var mod=MODULES.find(function(m){return m.id===b.modId;});
    var les=mod&&mod.lessons.find(function(l){return l.id===b.lesId;});
    if(!les)return '';
    return '<div class="lb-row" role="button" tabindex="0" style="cursor:pointer" onclick="fadeNav(function(){navTo(\''+b.modId+'\',\''+b.lesId+'\');closeModal(\'bmModal\');})">'+
      '<span style="font-size:1.1rem">'+mod.icon+'</span>'+
      '<span style="flex:1"><strong>'+les.title+'</strong><br><span style="font-size:.75rem;color:var(--txm)">'+mod.title+'</span></span>'+
      '<button onclick="event.stopPropagation();toggleBookmark(\''+b.lesId+'\',\''+b.modId+'\')" style="background:none;border:none;cursor:pointer;color:var(--err);font-size:.85rem;padding:.2rem .4rem">×</button></div>';
  }).join('');
  document.getElementById('bmList').innerHTML=list;
  openModal('bmModal');
}

// Certificate
function drawStar(ctx,cx,cy,spikes,outerR,innerR,color){
  var rot=-Math.PI/2,step=Math.PI/spikes;ctx.beginPath();
  for(var i=0;i<spikes;i++){ctx.lineTo(cx+Math.cos(rot)*outerR,cy+Math.sin(rot)*outerR);rot+=step;ctx.lineTo(cx+Math.cos(rot)*innerR,cy+Math.sin(rot)*innerR);rot+=step;}
  ctx.closePath();ctx.fillStyle=color;ctx.fill();
}
function generateCertificate(){
  var name=(document.getElementById('certName').value.trim())||'Claude Code Learner';
  var canvas=document.getElementById('certCanvas');
  var W=800,H=560,S=2,cx=400;
  canvas.style.display='block';canvas.width=W*S;canvas.height=H*S;
  var ctx=canvas.getContext('2d');ctx.setTransform(S,0,0,S,0,0);
  var cream='#faf6ee',ink='#2b2420',clay='#c15f3c',clayD='#9c4226',gold='#c99a2e',mut='#8a7f76',hair='#e6dccb';
  ctx.fillStyle=cream;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle=clay;ctx.lineWidth=3;ctx.strokeRect(26,26,W-52,H-52);
  ctx.strokeStyle=clayD;ctx.lineWidth=1;ctx.strokeRect(38,38,W-76,H-76);
  ctx.fillStyle=clay;[[26,26],[W-26,26],[26,H-26],[W-26,H-26]].forEach(function(pt){ctx.save();ctx.translate(pt[0],pt[1]);ctx.rotate(Math.PI/4);ctx.fillRect(-5,-5,10,10);ctx.restore();});
  ctx.textAlign='center';ctx.textBaseline='alphabetic';
  var ey=96;
  ctx.beginPath();ctx.arc(cx,ey,30,0,7);ctx.fillStyle=clay;ctx.fill();
  ctx.lineWidth=1.5;ctx.strokeStyle=gold;ctx.beginPath();ctx.arc(cx,ey,35,0,7);ctx.stroke();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(cx+5,ey-15);ctx.lineTo(cx-9,ey+3);ctx.lineTo(cx-1,ey+3);ctx.lineTo(cx-5,ey+15);ctx.lineTo(cx+10,ey-5);ctx.lineTo(cx+2,ey-5);ctx.closePath();ctx.fill();
  ctx.letterSpacing='4px';ctx.fillStyle=clayD;ctx.font='bold 13px Arial,sans-serif';ctx.fillText('CLAUDE CODE EXPERT',cx,ey+64);
  ctx.letterSpacing='6px';ctx.fillStyle=ink;ctx.font='30px Georgia,serif';ctx.fillText('CERTIFICATE',cx,210);
  ctx.letterSpacing='7px';ctx.font='14px Georgia,serif';ctx.fillStyle=clay;ctx.fillText('OF COMPLETION',cx,234);
  ctx.letterSpacing='0px';
  ctx.strokeStyle=gold;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(cx-38,252);ctx.lineTo(cx+38,252);ctx.stroke();
  ctx.fillStyle=mut;ctx.font='italic 15px Georgia,serif';ctx.fillText('This certificate is proudly presented to',cx,290);
  var fs=44;ctx.font='bold '+fs+'px Georgia,serif';var nw=ctx.measureText(name).width;
  if(nw>560){fs=Math.floor(fs*560/nw);ctx.font='bold '+fs+'px Georgia,serif';nw=ctx.measureText(name).width;}
  ctx.fillStyle=ink;ctx.fillText(name,cx,340);
  ctx.strokeStyle=clay;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx-nw/2-12,356);ctx.lineTo(cx+nw/2+12,356);ctx.stroke();
  ctx.fillStyle=clay;[cx-nw/2-20,cx+nw/2+20].forEach(function(x){ctx.save();ctx.translate(x,356);ctx.rotate(Math.PI/4);ctx.fillRect(-3,-3,6,6);ctx.restore();});
  ctx.fillStyle=mut;ctx.font='15px Georgia,serif';ctx.fillText('for successfully completing the',cx,392);
  ctx.fillStyle=ink;ctx.font='bold 19px Georgia,serif';ctx.fillText('Claude Code — Interactive Course',cx,418);
  var by=464;
  ctx.strokeStyle=hair;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(150,by);ctx.lineTo(650,by);ctx.stroke();
  ctx.fillStyle=cream;ctx.beginPath();ctx.arc(cx,by,30,0,7);ctx.fill();
  ctx.strokeStyle=clay;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(cx,by,26,0,7);ctx.stroke();
  ctx.strokeStyle=gold;ctx.lineWidth=1;ctx.beginPath();ctx.arc(cx,by,20,0,7);ctx.stroke();
  drawStar(ctx,cx,by,5,10,4.5,clay);
  ctx.letterSpacing='2px';ctx.fillStyle=clayD;ctx.font='bold 10px Arial,sans-serif';ctx.fillText('DATE',232,by-6);ctx.fillText('ACHIEVEMENT',568,by-6);
  ctx.letterSpacing='0px';ctx.fillStyle=ink;ctx.font='13px Georgia,serif';
  ctx.fillText(new Date().toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric'}),232,by+15);
  ctx.fillText('Level '+xpData.level+' · '+xpData.total+' XP',568,by+15);
  ctx.fillStyle=mut;ctx.font='11px Arial,sans-serif';ctx.fillText(completedLessons()+' of '+totalLessons()+' lessons completed',cx,516);
  document.getElementById('certDlBtn').style.display='inline-flex';var _sb=document.getElementById('certShareBtn');if(_sb){_sb.style.display='inline-flex';}
}
function downloadCertificate(){
  var a=document.createElement('a');a.download='claude-code-certificate.png';
  a.href=document.getElementById('certCanvas').toDataURL();a.click();
}

// Leaderboard
function addToLeaderboard(){
  var name=(document.getElementById('lbNameIn').value||'').trim();if(!name)return;
  var idx=leaderboard.findIndex(function(e){return e.name===name;});
  var entry={name:name,xp:xpData.total,level:xpData.level,lessons:completedLessons()};
  if(idx>=0)leaderboard[idx]=entry;else leaderboard.push(entry);
  leaderboard.sort(function(a,b){return b.xp-a.xp;});
  localStorage.setItem('cc-leaderboard',JSON.stringify(leaderboard));
  renderLeaderboard();
  toast('Score saved');
}
function renderLeaderboard(){
  var el=document.getElementById('lbList');if(!el)return;
  if(!leaderboard.length){el.innerHTML='<p style="text-align:center;color:var(--txm);padding:1rem">No scores saved yet. Save your first one above.</p>';return;}
  var m=['🥇','🥈','🥉'];
  el.innerHTML=leaderboard.slice(0,10).map(function(e,i){
    return '<div class="lb-row"><span class="lb-rank">'+(m[i]||(i+1))+'</span><span class="lb-name">'+escHtml(e.name)+'</span><span style="font-size:.75rem;color:var(--txm);margin-right:.5rem">'+e.lessons+' lessons</span><span class="lb-xp">'+e.xp+' XP</span></div>';
  }).join('');
}

function syntaxHL(esc, lang) {
  var l = (lang || '').toLowerCase();
  if (l === 'bash' || l === 'shell') {
    esc = esc.replace(/(^|\n)([ \t]*#[^\n]*)/g, '$1<span class="sy-cmt">$2</span>');
    esc = esc.replace(/(^|\n)(&gt; [^\n]*)/g, '$1<span class="sy-pmt">$2</span>');
  }
  if (l === 'diff') {
    esc = esc.replace(/(^|\n)(\+[^\n]+)/g, '$1<span class="sy-add">$2</span>');
    esc = esc.replace(/(^|\n)(-[^\n]+)/g, '$1<span class="sy-del">$2</span>');
  }
  if (l === 'json') {
    esc = esc.replace(/("(?:[^"\\]|\\.)*")(\s*:)/g, '<span class="sy-key">$1</span>$2');
  }
  if (l === 'markdown') {
    esc = esc.replace(/(^|\n)(#{1,3} [^\n]*)/g, '$1<span class="sy-hd">$2</span>');
    esc = esc.replace(/(`[^`\n]+`)/g, '<span class="sy-str">$1</span>');
  }
  return esc;
}

function cb(lang, code, title) {
  var id = 'c' + Math.random().toString(36).slice(2);
  _codes[id] = code;
  var esc = code.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  esc = syntaxHL(esc, lang);
  return '<div class="cb"><div class="cb-hdr"><span>' + (title || lang) + '</span>' +
    '<button class="cpbtn" onclick="cpCode(\'' + id + '\',this)">Copy</button></div>' +
    '<pre>' + esc + '</pre></div>';
}

function cpCode(id, btn) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(_codes[id] || '').then(function() {
      btn.textContent = 'Copied!'; btn.classList.add('copied');
      setTimeout(function(){ btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
    });
  }
}

function cal(type, title, body) {
  var icons = {info:'&#8505;&#65039;', warn:'&#9888;&#65039;', ok:'&#9989;', err:'&#10060;'};
  return '<div class="cal ' + type + '"><div class="cal-t">' + (icons[type]||'') + ' ' + title + '</div>' + body + '</div>';
}

function expd(label, body, ico) {
  ico = ico || '&#128161;';
  return '<details class="expd"><summary>' + ico + ' ' + label + '</summary>' +
    '<div class="expd-cnt">' + body + '</div></details>';
}

function exbox(steps, title) {
  title = title || 'Exercise';
  var shtml = steps.map(function(s){ return '<div class="ex-s">' + s + '</div>'; }).join('');
  return '<div class="exbox"><div class="ex-t">&#129514; ' + title + '</div>' + shtml + '</div>';
}

function quizBlock(qs) {
  var html = '<div class="quiz"><div class="quiz-t">&#129504; Knowledge Check</div>';
  qs.forEach(function(q, qi) {
    html += '<div class="q-item" data-qi="' + qi + '"><p>' + (qi+1) + '. ' + q.q + '</p><div class="q-opts">';
    q.opts.forEach(function(o, oi) {
      html += '<div class="q-opt" role="button" tabindex="0" data-iscorrect="' + (q.ans===oi) + '" onclick="ansQ(this,' + (q.ans===oi) + ')">' + o + '</div>';
    });
    var expText = q.exp ? q.exp : ('The correct answer is: <strong>' + q.opts[q.ans] + '</strong>');
    html += '</div><div class="q-exp">&#128161; ' + expText + '</div></div>';
  });
  return html + '</div>';
}

function ansQ(el, correct) {
  var opts = el.parentElement.querySelectorAll('.q-opt');
  opts.forEach(function(o){ o.classList.add('disabled'); });
  el.classList.add(correct ? 'correct' : 'wrong');
  if (!correct) {
    var correctOpt = el.parentElement.querySelector('[data-iscorrect="true"]');
    if (correctOpt) {
      correctOpt.classList.add('correct');
      showCorrectAnswer(correctOpt.textContent.trim());
    }
  }
  var qItem = el.closest('.q-item');
  if (qItem) {
    var expEl = qItem.querySelector('.q-exp');
    if (expEl) expEl.classList.add('show');
    if (currentLessonId) {
      var qi = qItem.dataset.qi;
      var qs = JSON.parse(localStorage.getItem('cc-quiz') || '{}');
      if (!qs[currentLessonId]) qs[currentLessonId] = {};
      qs[currentLessonId][qi] = { cidx: Array.from(opts).indexOf(el), ok: correct };
      localStorage.setItem('cc-quiz', JSON.stringify(qs));
    }
    checkQuizScore(el);
  }
}

function showCorrectAnswer(text) {
  var old = document.getElementById('cans-hint');
  if (old) old.remove();
  var el = document.createElement('div');
  el.id = 'cans-hint';
  el.className = 'cans-hint';
  el.innerHTML = '<b>&#9989; Correct Answer</b>' + text;
  document.body.appendChild(el);
  setTimeout(function() {
    el.style.opacity = '0'; el.style.transition = 'opacity .4s';
    setTimeout(function(){ el.remove(); }, 400);
  }, 5000);
}

// "Try it" terminal: learner types a command, gets feedback. Answers live in TRYIT (not in the HTML).
var TRYIT = {};
var tryitDone = JSON.parse(localStorage.getItem('cc-tryit') || '{}');
function tryit(id, task, answers, hint, output) {
  TRYIT[id] = { answers: answers, hint: hint, output: output || 'Done.', fails: 0 };
  var done = !!tryitDone[id];
  return '<div class="tryit' + (done ? ' solved' : '') + '" id="' + id + '">' +
    '<div class="ti-t">&#9000;&#65039; Try it <span class="ti-badge">' + (done ? '&#10003; solved' : '+10 XP') + '</span></div>' +
    '<p class="ti-task">' + task + '</p>' +
    '<div class="ti-term"><span class="ti-ps" aria-hidden="true">$</span>' +
    '<input class="ti-in" type="text" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Type your command" placeholder="type a command, then press Enter" onkeydown="if(event.key===\'Enter\'){tryCheck(\'' + id + '\')}">' +
    '<button class="ti-run" onclick="tryCheck(\'' + id + '\')">Run</button></div>' +
    '<div class="ti-out" aria-live="polite"></div></div>';
}
function tryNorm(v) { return String(v || '').replace(/^\s*[$>]\s*/, '').replace(/\s+/g, ' ').trim(); }
function tryCheck(id) {
  var t = TRYIT[id], box = document.getElementById(id); if (!t || !box) return;
  var inp = box.querySelector('.ti-in'), out = box.querySelector('.ti-out');
  var v = tryNorm(inp.value); if (!v) { inp.focus(); return; }
  var ok = t.answers.some(function(a){ return (a instanceof RegExp) ? a.test(v) : tryNorm(a).toLowerCase() === v.toLowerCase(); });
  if (ok) {
    out.className = 'ti-out ok';
    out.innerHTML = '<div class="ti-echo">$ ' + escHtml(v) + '</div><div>' + escHtml(t.output) + '</div><div class="ti-msg">&#9989; Correct!</div>';
    if (!tryitDone[id]) {
      tryitDone[id] = true; localStorage.setItem('cc-tryit', JSON.stringify(tryitDone));
      awardXP(10); toast('+10 XP — nice command!');
    }
    box.classList.add('solved'); box.querySelector('.ti-badge').innerHTML = '&#10003; solved';
  } else {
    t.fails++;
    out.className = 'ti-out err';
    var first = (t.answers[0] instanceof RegExp) ? '' : String(t.answers[0]);
    out.innerHTML = '<div class="ti-echo">$ ' + escHtml(v) + '</div><div class="ti-msg">Not quite. ' +
      (t.fails >= 1 ? '<strong>Hint:</strong> ' + t.hint : '') + '</div>' +
      (t.fails >= 2 && first ? '<button class="ti-show" onclick="var i=this.closest(\'.tryit\').querySelector(\'.ti-in\');i.value=' + escHtml(JSON.stringify(first)) + ';i.focus()">Show answer</button>' : '');
  }
}

function tbl(headers, rows) {
  var html = '<table><thead><tr>' + headers.map(function(h){ return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>';
  rows.forEach(function(r){ html += '<tr>' + r.map(function(c){ return '<td>' + c + '</td>'; }).join('') + '</tr>'; });
  return html + '</tbody></table>';
}

// ── Progress ──────────────────────────────────────────────────────────
var progress = JSON.parse(localStorage.getItem('cc-prog') || '{}');
var milestones = JSON.parse(localStorage.getItem('cc-ms') || '{}');

function saveProgress(){ localStorage.setItem('cc-prog', JSON.stringify(progress)); }
function totalLessons(){ return MODULES.reduce(function(a,m){ return a+m.lessons.length; }, 0); }
function completedLessons(){ return Object.values(progress).filter(Boolean).length; }
function saveMilestones(){ localStorage.setItem('cc-ms', JSON.stringify(milestones)); }

function markDone(lessonId) {
  if (!progress[lessonId]) {
    progress[lessonId] = true; saveProgress(); updateProgressUI();
    awardXP(50); checkBadges();
    toast('✅ Lesson complete! +50 XP');
  } else {
    toast('Lesson already completed!');
  }
}

function updateProgressUI() {
  var pct = totalLessons() ? Math.round(completedLessons()/totalLessons()*100) : 0;
  document.getElementById('hdrPct').textContent = pct + '%';
  document.querySelectorAll('[data-lid]').forEach(function(el) {
    var lchk = el.querySelector('.lchk');
    if (lchk) lchk.classList.toggle('done', !!progress[el.dataset.lid]);
  });
  MODULES.forEach(function(m) {
    var done = m.lessons.filter(function(l){ return progress[l.id]; }).length;
    var fill = document.getElementById('pf-'+m.id);
    var lbl  = document.getElementById('plbl-'+m.id);
    if (fill) fill.style.width = (done/m.lessons.length*100) + '%';
    if (lbl)  lbl.textContent  = done + '/' + m.lessons.length;
  });
}

// ── Toast ─────────────────────────────────────────────────────────────
function toast(msg) {
  var tc = document.getElementById('tc');
  var t = document.createElement('div');
  t.className = 'toast'; t.textContent = '✅ ' + msg;
  tc.appendChild(t);
  setTimeout(function(){ t.style.opacity='0'; t.style.transition='opacity .3s'; setTimeout(function(){ t.remove(); },300); }, 2200);
}

// ── Modals ─────────────────────────────────────────────────────────────
function openModal(id){ document.getElementById(id).classList.add('open'); }
function closeModal(id){ document.getElementById(id).classList.remove('open'); }
function toggleResMenu(e){ if(e){e.stopPropagation();} document.getElementById('resMenu').classList.toggle('open'); }
function pickRes(fn){ var m=document.getElementById('resMenu'); if(m){m.classList.remove('open');} fn(); }
document.addEventListener('click',function(e){ var m=document.getElementById('resMenu'); if(m && !m.contains(e.target)){ m.classList.remove('open'); } });

// ── Theme ─────────────────────────────────────────────────────────────
function toggleTheme() {
  var d = document.documentElement;
  var dark = d.dataset.theme === 'dark';
  d.dataset.theme = dark ? 'light' : 'dark';
  document.getElementById('thBtn').innerHTML = dark ? '&#127769;' : '&#9728;&#65039;';
  localStorage.setItem('cc-theme', dark ? 'light' : 'dark');
}
(function(){
  var t = localStorage.getItem('cc-theme');
  if (!t && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) t = 'dark';
  if (t) { document.documentElement.dataset.theme = t; if (t==='dark') document.getElementById('thBtn').innerHTML='&#9728;&#65039;'; }
})();

// ── Sidebar ───────────────────────────────────────────────────────────
function buildSidebar() {
  var sb = document.getElementById('sidebar');
  var html = '';
  MODULES.forEach(function(m) {
    var done  = m.lessons.filter(function(l){ return progress[l.id]; }).length;
    var total = m.lessons.length;
    html += '<div>';
    html += '<button class="sb-mod-btn" onclick="togMod(this)">' + m.icon + ' ' + m.title + '<span class="sb-mmeta" style="margin-left:auto">' + done + '/' + total + ' &middot; ~' + moduleMinutes(m) + 'm</span><span style="font-size:.65rem;margin-left:.45rem">&#9660;</span></button>';
    html += '<div class="sb-lessons">';
    html += '<div class="sb-prog"><div class="pbar"><div class="pfill" id="pf-' + m.id + '" style="width:' + (done/total*100) + '%"></div></div><span id="plbl-' + m.id + '">' + done + '/' + total + '</span></div>';
    m.lessons.forEach(function(l) {
      html += '<button class="sb-l-btn" data-lid="' + l.id + '" onclick="navTo(\'' + m.id + '\',\'' + l.id + '\')">' +
        '<span style="flex:1;text-align:left">' + l.title + '</span>' +
        '<span class="lchk' + (progress[l.id]?' done':'') + '">&#10003;</span></button>';
    });
    html += '</div></div>';
  });
  html += '<hr class="sbdiv">';
  html += '<button class="sb-mod-btn" onclick="openModal(\'glosModal\')">&#128214; Glossary</button>';
  html += '<button class="sb-mod-btn" onclick="openModal(\'csModal\')">&#9000; Cheat Sheet</button>';
  html += '<button class="sb-mod-btn" onclick="openModal(\'tsModal\')">&#128295; Troubleshooting</button>';
  html += '<button class="sb-mod-btn" onclick="showReleases()">&#127381; What&rsquo;s New in Claude Code</button>';
  html += '<button class="sb-mod-btn" onclick="showBlog()">&#128240; New in AI</button>';
  html += '<p class="sb-disc">Independent learning resource. Not affiliated with or endorsed by Anthropic. Claude and Claude Code are trademarks of Anthropic.</p>';
  sb.innerHTML = html;
  var first = sb.querySelector('.sb-lessons');
  if (first) first.classList.add('open');
}

function togMod(btn) {
  btn.nextElementSibling.classList.toggle('open');
}

// ── Navigation ────────────────────────────────────────────────────────
function navTo(modId, lesId) {
  var mod = MODULES.find(function(m){ return m.id===modId; });
  var les = mod && mod.lessons.find(function(l){ return l.id===lesId; });
  if (!les) return;
  document.querySelectorAll('.sb-l-btn').forEach(function(b){ b.classList.remove('active'); });
  var btn = document.querySelector('[data-lid="' + lesId + '"]');
  if (btn) {
    btn.classList.add('active');
    var pane = btn.closest('.sb-lessons');
    if (pane) pane.classList.add('open');
  }
  document.getElementById('sidebar').classList.remove('open');
  setRoute('#/' + modId + '/' + lesId);
  fadeNav(function(){ renderLesson(mod, les); window.scrollTo(0,0); });
}

// ── Routing: every page has its own link (#/module/lesson, #/news, #/whats-new) ──
var _routing = false;
function setRoute(h) {
  if (_routing) return;
  if ((location.hash || '') === (h || '')) return;
  try { history.pushState(null, '', h || (location.pathname + location.search)); } catch (e) { location.hash = h; }
}
function route() {
  _routing = true;
  try {
    var parts = (location.hash || '').replace(/^#\/?/, '').split('/');
    if (parts[0] === 'news') showBlog();
    else if (parts[0] === 'whats-new') showReleases();
    else if (parts[0] && parts[1]) {
      var mod = MODULES.find(function(m){ return m.id === parts[0]; });
      var les = mod && mod.lessons.find(function(l){ return l.id === parts[1]; });
      if (les) navTo(mod.id, les.id); else showWelcome();
    } else showWelcome();
  } finally { _routing = false; }
}
window.addEventListener('popstate', route);
function copyLink() {
  var url = location.href;
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function(){ toast('Link copied'); }, function(){ prompt('Copy this link:', url); });
  else prompt('Copy this link:', url);
}

function renderLesson(mod, les) {
  currentLessonId = les.id; currentModId = mod.id;
  try{ localStorage.setItem('cc-last', JSON.stringify({modId:mod.id,lesId:les.id})); }catch(e){}
  var liIdx  = mod.lessons.findIndex(function(l){ return l.id===les.id; });
  var modIdx = MODULES.findIndex(function(m){ return m.id===mod.id; });
  var prev   = mod.lessons[liIdx-1] || (modIdx>0 ? MODULES[modIdx-1].lessons.slice(-1)[0] : null);
  var prevMod= prev ? (mod.lessons[liIdx-1] ? mod : MODULES[modIdx-1]) : null;
  var next   = mod.lessons[liIdx+1] || (MODULES[modIdx+1] ? MODULES[modIdx+1].lessons[0] : null);
  var nextMod= next ? (mod.lessons[liIdx+1] ? mod : MODULES[modIdx+1]) : null;

  var contentHtml = '';
  try {
    contentHtml = les.content();
  } catch(e) {
    contentHtml = cal('err','Lesson Error','Could not load: ' + e.message);
  }

  var rt = readTime(contentHtml);
  var savedNote = localStorage.getItem('cc-note-' + les.id) || '';
  var escapedNote = savedNote.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  var notesHtml = '<details class="notes-wrap"><summary class="notes-sum">&#128221; My Notes' +
    '<span style="margin-left:auto;font-weight:400;font-size:.7rem;color:var(--txm)">' + (savedNote ? '&#9679; has notes' : 'tap to open') + '</span></summary>' +
    '<div class="notes-body"><textarea class="notes-ta" id="notesTA" placeholder="Your notes for this lesson..." oninput="saveNote(\'' + les.id + '\',this.value)">' + escapedNote + '</textarea>' +
    '<div class="notes-st" id="notesSt"></div></div></details>';

  var isDone = !!progress[les.id];
  var isBm = bookmarks.some(function(b){ return b.lesId===les.id; });
  var html =
    '<div class="l-crumb"><span>' + mod.icon + ' ' + mod.title + '</span><span style="color:var(--bd)"> › </span><span>' + les.title + '</span></div>' +
    '<h1 class="l-title">' + les.title + '</h1>' +
    '<div class="l-goal">&#127919; <div><strong>Goal:</strong> ' + les.goal + '</div></div>' +
    '<div class="rtime">&#128337; ' + rt + ' &nbsp;&#9679;&nbsp; Press 1&ndash;4 to answer quizzes</div>' +
    '<div class="l-fresh">&#128467;&#65039; Last updated <strong>' + fmtDay(les.updated || CONTENT_UPDATED) + '</strong><span id="freshRel"></span></div>' +
    contentHtml +
    notesHtml +
    '<div class="cmp-sec"><span class="cst">' + (isDone ? '&#9989; You completed this lesson!' : 'Mark this lesson as complete when you are done.') + '</span>' +
    '<button class="bm-btn" onclick="copyLink()" title="Copy a link to this lesson" aria-label="Copy a link to this lesson">&#128279;</button>' +
    '<button id="bmBtn" class="bm-btn' + (isBm?' bookmarked':'') + '" onclick="toggleBookmark(\'' + les.id + '\',\'' + mod.id + '\')" title="Bookmark">' + (isBm?'★':'☆') + '</button>' +
    '<button class="btn ' + (isDone?'btn-s':'btn-ok') + '" onclick="markDone(\'' + les.id + '\')">' + (isDone?'Completed &#10003;':'Mark Complete') + '</button></div>' +
    '<div class="l-nav">' +
    (prev ? '<button class="btn btn-s" onclick="navTo(\'' + prevMod.id + '\',\'' + prev.id + '\')">&#8592; ' + prev.title + '</button>' : '<div></div>') +
    (next ? '<button class="btn btn-p" onclick="navTo(\'' + nextMod.id + '\',\'' + next.id + '\')">' + next.title + ' &#8594;</button>' : '<button class="btn btn-ok" onclick="showWelcome()">&#127937; Back to Home</button>') +
    '</div>';

  document.getElementById('content').innerHTML = html;
  restoreQuizState(les.id);
  // How many Claude Code releases shipped since this lesson was last updated?
  var since = les.updated || CONTENT_UPDATED;
  fetchReleases().then(function(rels){
    var el = document.getElementById('freshRel'); if (!el || currentLessonId !== les.id) return;
    var cut = new Date(since + 'T23:59:59Z').getTime();
    var n = rels.filter(function(r){ return r.date && new Date(r.date).getTime() > cut; }).length;
    if (n) el.innerHTML = ' &middot; <a href="#/whats-new" onclick="showReleases();return false">' + n + ' Claude Code release' + (n === 1 ? '' : 's') + ' since &rarr;</a>';
  }).catch(function(){});
}

// ── Search ─────────────────────────────────────────────────────────────
function doSearch(q) {
  var box = document.getElementById('srchRes');
  if (!q.trim()) { box.classList.remove('open'); return; }
  var terms = q.toLowerCase().split(' ');
  var results = [];
  MODULES.forEach(function(m) {
    m.lessons.forEach(function(l) {
      var text = (l.title + ' ' + l.goal + ' ' + (l.tags||'')).toLowerCase();
      if (terms.every(function(t){ return text.includes(t); })) results.push({mod:m,les:l});
    });
  });
  if (!results.length) {
    box.innerHTML = '<div class="sri"><span class="sri-t">No results found</span></div>';
  } else {
    box.innerHTML = results.slice(0,8).map(function(r) {
      return '<div class="sri" role="button" tabindex="0" onclick="navTo(\'' + r.mod.id + '\',\'' + r.les.id + '\')">' +
        '<div class="sri-t">' + r.les.title + '</div>' +
        '<div class="sri-m">' + r.mod.icon + ' ' + r.mod.title + '</div></div>';
    }).join('');
  }
  box.classList.add('open');
}

// ── Welcome ────────────────────────────────────────────────────────────
// ── Blog (auto-fetched AI news) ────────────────────────────
function escHtml(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
function blogSafeUrl(u){ u=String(u||''); return /^https?:\/\//i.test(u) ? u : '#'; }
function blogTimeAgo(iso){ var d=new Date(iso), s=(Date.now()-d.getTime())/1000; if(isNaN(s)) return ''; if(s<3600) return Math.max(1,Math.round(s/60))+'m ago'; if(s<86400) return Math.round(s/3600)+'h ago'; if(s<604800) return Math.round(s/86400)+'d ago'; return d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}); }
function showBlog(){
  if(window.Home3D){ window.Home3D.hide(); }
  setRoute('#/news'); currentLessonId = '';
  document.getElementById('sidebar').classList.remove('open');
  fadeNav(function(){
    document.querySelectorAll('.sb-l-btn').forEach(function(b){ b.classList.remove('active'); });
    document.getElementById('content').innerHTML = '<div class="blog"><div class="blog-hd"><h1>&#128240; New in AI <span class="blog-updated" id="blogUpdated"></span></h1><p class="blog-sub">Fresh AI headlines, pulled live from news feeds every time you open this page.</p></div><div id="blogList" class="blog-list"><p class="blog-empty">Loading latest posts…</p></div></div>';
    var base = null;
    fetch('posts.json', { cache: 'no-cache' }).then(function(r){ return r.ok ? r.json() : null; }).then(function(data){
      if(data===null) return;
      var posts = Array.isArray(data) ? data : ((data && data.posts) || []);
      var updated = Array.isArray(data) ? (posts[0] && posts[0].date) : (data && data.updatedAt);
      base = posts;
      if(!document.getElementById('blogList').dataset.live) renderBlogList(posts, updated);
    }).catch(function(){}).then(function(){
      // Then pull live headlines straight from news feeds, so new stories show on every visit
      return fetchLiveNews().then(function(live){
        var merged = mergeBlogPosts(live, base || []);
        var list = document.getElementById('blogList'); if(list) list.dataset.live = '1';
        renderBlogList(merged, new Date().toISOString(), true);
      });
    }).catch(function(){ if(base===null) renderBlogList(null); });
    window.scrollTo(0,0);
  });
}
// Live news: Bing News RSS via rss2json (CORS-enabled). Cached 10 min per browser session.
var LIVE_FEEDS = [
  'https://www.bing.com/news/search?q=Anthropic+Claude&format=rss',
  'https://www.bing.com/news/search?q=ChatGPT+OpenAI+Gemini+LLM&format=rss',
  'https://www.bing.com/news/search?q=generative+AI+model&format=rss'
];
function fetchLiveNews(){
  try { var c = JSON.parse(sessionStorage.getItem('cc-live-news')||'null'); if(c && Date.now()-c.t < 600000 && c.posts.length) return Promise.resolve(c.posts); } catch(e){}
  var reqs = LIVE_FEEDS.map(function(f){
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = ctl ? setTimeout(function(){ ctl.abort(); }, 8000) : 0;
    return fetch('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(f), ctl ? { signal: ctl.signal } : {})
      .then(function(r){ clearTimeout(timer); return r.ok ? r.json() : null; })
      .then(function(d){ return (d && d.status==='ok' && d.items) ? d.items.map(liveItemToPost).filter(Boolean) : []; })
      .catch(function(){ return []; });
  });
  return Promise.all(reqs).then(function(lists){
    var posts = [].concat.apply([], lists);
    if(!posts.length) throw new Error('no live news');
    try { sessionStorage.setItem('cc-live-news', JSON.stringify({ t: Date.now(), posts: posts })); } catch(e){}
    return posts;
  });
}
function liveItemToPost(it){
  var link = String(it.link||''), m = link.match(/[?&]url=([^&]+)/);
  if(m){ try { link = decodeURIComponent(m[1]); } catch(e){} }
  if(!/^https?:\/\//i.test(link)) return null;
  var host = ''; try { host = new URL(link).hostname.replace(/^www\./,''); } catch(e){}
  var d = new Date(String(it.pubDate||'').replace(' ','T') + 'Z');
  var tmp = document.createElement('div'); tmp.innerHTML = it.description || '';
  return { title: String(it.title||'').trim(), link: link, source: host, summary: (tmp.textContent||'').trim().slice(0,220), date: isNaN(d) ? new Date().toISOString() : d.toISOString() };
}
function mergeBlogPosts(a, b){
  var seen = {}, out = [];
  a.concat(b).forEach(function(p){
    if(!p || !p.title) return;
    var k = p.title.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().slice(0,60);
    if(seen[k] || seen[p.link]) return; seen[k] = seen[p.link] = 1; out.push(p);
  });
  return out.sort(function(x,y){ return new Date(y.date) - new Date(x.date); }).slice(0, 50);
}
// ── What's new in Claude Code (official release notes from GitHub) ──
var CONTENT_UPDATED = '2026-12-02';   // date the course content was last updated (lessons can override with `updated`)
function fmtDay(iso){ var d = new Date(iso + 'T12:00:00Z'); return isNaN(d) ? iso : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
var _relPromise = null;
function fetchReleases(){
  if (_relPromise) return _relPromise;
  try { var c = JSON.parse(localStorage.getItem('cc-releases') || 'null'); if (c && Date.now() - c.t < 3600000 && c.list.length) return (_relPromise = Promise.resolve(c.list)); } catch(e){}
  function bullets(md){ return String(md || '').split(/\r?\n/).filter(function(l){ return /^\s*[-*]\s+/.test(l); }).map(function(l){ return l.replace(/^\s*[-*]\s+/, '').trim(); }); }
  _relPromise = fetch('https://api.github.com/repos/anthropics/claude-code/releases?per_page=30')
    .then(function(r){ if (!r.ok) throw new Error('api ' + r.status); return r.json(); })
    .then(function(arr){ return arr.filter(function(r){ return !r.draft; }).map(function(r){ return { v: String(r.tag_name || r.name || '').replace(/^v/, ''), date: r.published_at, url: r.html_url, items: bullets(r.body) }; }); })
    .catch(function(){
      // GitHub API rate-limited or down: fall back to the raw changelog (no dates)
      return fetch('https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md').then(function(r){ if (!r.ok) throw new Error('changelog ' + r.status); return r.text(); })
        .then(function(md){ return md.split(/^## /m).slice(1, 31).map(function(sec){ var nl = sec.indexOf('\n'); return { v: sec.slice(0, nl).trim(), date: null, url: 'https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md', items: bullets(sec.slice(nl)) }; }); });
    })
    .then(function(list){
      list = list.filter(function(r){ return r.v && r.items.length; });
      if (!list.length) throw new Error('no releases');
      try { localStorage.setItem('cc-releases', JSON.stringify({ t: Date.now(), list: list })); } catch(e){}
      return list;
    });
  _relPromise.catch(function(){ _relPromise = null; });
  return _relPromise;
}
function mdInline(t){
  var h = escHtml(t);
  h = h.replace(/`([^`]+)`/g, '<code>$1</code>');
  h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  h = h.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, function(_, txt, url){ return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + txt + '</a>'; });
  return h;
}
function relKind(item){ var w = (item.match(/^(?:[A-Za-z]+:\s*)?(\w+)/) || [])[1] || ''; w = w.toLowerCase(); return w === 'added' ? 'add' : w === 'fixed' ? 'fix' : (w === 'changed' || w === 'improved' || w === 'updated') ? 'chg' : (w === 'removed' || w === 'deprecated') ? 'rem' : 'oth'; }
function showReleases(){
  if (window.Home3D) { window.Home3D.hide(); }
  setRoute('#/whats-new'); currentLessonId = '';
  document.getElementById('sidebar').classList.remove('open');
  fadeNav(function(){
    document.querySelectorAll('.sb-l-btn').forEach(function(b){ b.classList.remove('active'); });
    document.getElementById('content').innerHTML =
      '<div class="blog rel"><div class="blog-hd"><h1>&#127381; What&rsquo;s new in Claude Code <span class="blog-updated" id="relBadge"></span></h1>' +
      '<p class="blog-sub">Every Claude Code release, straight from Anthropic&rsquo;s official release notes on <a href="https://github.com/anthropics/claude-code/releases" target="_blank" rel="noopener noreferrer">GitHub</a>. New features here often mean a lesson needs a refresh.</p>' +
      '<div class="rel-tools"><input id="relFilter" type="search" placeholder="Filter changes, e.g. hooks, MCP, Windows&hellip;" aria-label="Filter release notes" oninput="filterReleases(this.value)">' +
      '<div class="rel-legend"><span class="rk add">Added</span><span class="rk chg">Changed</span><span class="rk fix">Fixed</span></div></div></div>' +
      '<div id="relList" class="blog-list"><p class="blog-empty">Loading release notes&hellip;</p></div></div>';
    window.scrollTo(0,0);
    fetchReleases().then(function(list){
      var badge = document.getElementById('relBadge'); if (badge) badge.textContent = 'Latest v' + list[0].v;
      var box = document.getElementById('relList'); if (!box) return;
      box.innerHTML = list.map(function(r, i){
        var lis = r.items.map(function(it){ var k = relKind(it); return '<li class="rel-i ' + k + '"><span class="rk ' + k + '" aria-hidden="true"></span><span>' + mdInline(it) + '</span></li>'; });
        var shown = lis.slice(0, 8).join(''), more = lis.slice(8).join('');
        return '<section class="blog-card rel-card">' +
          '<div class="bp-meta"><span class="bp-src">v' + escHtml(r.v) + (i === 0 ? ' &middot; latest' : '') + '</span><span class="bp-date">' + (r.date ? escHtml(blogTimeAgo(r.date)) : '') + '</span></div>' +
          '<ul class="rel-ul">' + shown + '</ul>' +
          (more ? '<details class="rel-more"><summary>Show ' + (lis.length - 8) + ' more change' + (lis.length - 8 === 1 ? '' : 's') + '</summary><ul class="rel-ul">' + more + '</ul></details>' : '') +
          '<a class="bp-read" href="' + escHtml(blogSafeUrl(r.url)) + '" target="_blank" rel="noopener noreferrer">Full notes on GitHub &#8599;</a></section>';
      }).join('');
    }).catch(function(){
      var box = document.getElementById('relList');
      if (box) box.innerHTML = '<p class="blog-empty">Could not load release notes right now. See them on <a href="https://github.com/anthropics/claude-code/releases" target="_blank" rel="noopener noreferrer">GitHub</a>.</p>';
    });
  });
}
function filterReleases(q){
  q = String(q || '').toLowerCase().trim();
  document.querySelectorAll('#relList .rel-card').forEach(function(card){
    var any = false;
    card.querySelectorAll('.rel-i').forEach(function(li){ var hit = !q || li.textContent.toLowerCase().indexOf(q) !== -1; li.style.display = hit ? '' : 'none'; if (hit) any = true; });
    if (q) card.querySelectorAll('.rel-more').forEach(function(d){ d.open = true; });
    card.style.display = any ? '' : 'none';
  });
}

function renderBlogList(posts, updated, live){
  var badge=document.getElementById('blogUpdated');
  if(badge){ badge.textContent = (posts && posts.length && updated) ? (live ? '● Live' : ('Updated ' + blogTimeAgo(updated))) : ''; }
  var box=document.getElementById('blogList'); if(!box) return;
  if(posts===null){ box.innerHTML='<p class="blog-empty">Could not load posts right now. Please try again later.</p>'; return; }
  if(!posts.length){ box.innerHTML='<p class="blog-empty">No posts yet — the daily updater will fill this in soon.</p>'; return; }
  box.innerHTML = posts.map(function(p){
    var src = p.source ? ('<span class="bp-src">'+escHtml(p.source)+'</span>') : '';
    var sum = p.summary ? ('<p class="bp-sum">'+escHtml(p.summary)+'</p>') : '';
    return '<a class="blog-card" href="'+escHtml(blogSafeUrl(p.link))+'" target="_blank" rel="noopener noreferrer">'+
      '<div class="bp-meta">'+src+'<span class="bp-date">'+escHtml(blogTimeAgo(p.date))+'</span></div>'+
      '<h3 class="bp-title">'+escHtml(p.title)+'</h3>'+sum+
      '<span class="bp-read">Read article &#8599;</span></a>';
  }).join('');
}
function showWelcome() {
  setRoute('');
  currentLessonId = '';
  fadeNav(function(){
    document.querySelectorAll('.sb-l-btn').forEach(function(b){ b.classList.remove('active'); });
    var pct = totalLessons() ? Math.round(completedLessons()/totalLessons()*100) : 0;
    var _last=null; try{ _last=JSON.parse(localStorage.getItem('cc-last')||'null'); }catch(e){}
    var _lm=_last&&MODULES.find(function(m){return m.id===_last.modId;});
    var _ll=_lm&&_lm.lessons.find(function(l){return l.id===_last.lesId;});
    var resumeHtml=_ll?('<div class="resume-card" role="button" tabindex="0" onclick="navTo(\''+_lm.id+'\',\''+_ll.id+'\')"><div class="resume-ico">'+_lm.icon+'</div><div class="resume-meta"><div class="resume-lbl">Resume where you left off</div><div class="resume-title">'+_ll.title+'</div><div class="resume-mod">'+_lm.title+'</div></div><div class="resume-go">&#8594;</div></div>'):'';
    var cards = MODULES.map(function(m) {
      return '<div class="wcard" role="button" tabindex="0" onclick="navTo(\'' + m.id + '\',\'' + m.lessons[0].id + '\')">' +
        '<div class="wcard-ico">' + m.icon + '</div><h3>' + m.title + '</h3>' +
        '<p>' + m.lessons.length + ' lessons &middot; ' + m.desc + '</p></div>';
    }).join('');

    document.getElementById('content').innerHTML =
      '<div class="welcome">' +
      '<div class="wlogo">&#9889;</div>' +
      '<h1>Claude Code Expert</h1>' +
      '<p class="wsub">Go from your very first terminal command to building a complete project with AI &mdash; step by step, no experience required.</p>' +
      resumeHtml +
      (pct > 0 ? cal('ok', 'Welcome back! &#127881;', 'You have completed ' + completedLessons() + ' of ' + totalLessons() + ' lessons (' + pct + '%). ' + xpData.total + ' XP &bull; Level ' + xpData.level + '. Keep going!') : '') +
      '<div class="wcards">' + cards + '</div>' +
      '<p style="font-size:.82rem;color:var(--txm)">Progress is saved automatically. Use the sidebar to jump to any lesson.</p>' +
      '<p class="w-disc">Independent learning resource &mdash; not affiliated with or endorsed by Anthropic.</p>' +
      '</div>';
  });
}

// ── Mobile menu ───────────────────────────────────────────────────────
document.getElementById('menuBtn').onclick = function() {
  document.getElementById('sidebar').classList.toggle('open');
};

// ── Milestone toggle ───────────────────────────────────────────────────
function togMS(id) {
  milestones[id] = !milestones[id]; saveMilestones();
  var item = document.getElementById('ms-'+id);
  if (item) {
    item.classList.toggle('done', !!milestones[id]);
    item.querySelector('.ms-chk').innerHTML = milestones[id] ? '&#9989;' : '&#11036;';
  }
}

// ── Troubleshooting accordion ──────────────────────────────────────────
function togTS(btn) {
  btn.nextElementSibling.classList.toggle('open');
}

// ── Read time ─────────────────────────────────────────────────────────
function readTime(html) {
  var words = html.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length;
  return '~' + Math.max(1, Math.round(words / 200)) + ' min read';
}

// ── Lesson notes ──────────────────────────────────────────────────────
var _nsTimer;
function saveNote(lid, val) {
  clearTimeout(_nsTimer);
  _nsTimer = setTimeout(function() {
    localStorage.setItem('cc-note-' + lid, val);
    var st = document.getElementById('notesSt');
    if (st) { st.textContent = 'Saved'; setTimeout(function(){ if(st) st.textContent=''; }, 1500); }
  }, 600);
}

// ── Quiz persistence ──────────────────────────────────────────────────
function restoreQuizState(lesId) {
  var qs = JSON.parse(localStorage.getItem('cc-quiz') || '{}');
  var state = qs[lesId];
  if (!state) return;
  document.querySelectorAll('.q-item').forEach(function(item) {
    var qi = item.dataset.qi;
    if (!state[qi]) return;
    var s = state[qi];
    var opts = item.querySelectorAll('.q-opt');
    opts.forEach(function(o){ o.classList.add('disabled'); });
    if (opts[s.cidx]) opts[s.cidx].classList.add(s.ok ? 'correct' : 'wrong');
    if (!s.ok) {
      var copt = item.querySelector('[data-iscorrect="true"]');
      if (copt) copt.classList.add('correct');
    }
    var expEl = item.querySelector('.q-exp');
    if (expEl) expEl.classList.add('show');
  });
}

// ── Reset progress ────────────────────────────────────────────────────
function resetProgress() {
  if (!confirm('Reset all progress? This clears completed lessons and quiz answers. This cannot be undone.')) return;
  progress = {}; milestones = {};
  localStorage.removeItem('cc-prog');
  localStorage.removeItem('cc-ms');
  localStorage.removeItem('cc-quiz');
  updateProgressUI(); buildSidebar();
  toast('Progress has been reset.');
}

// Export / Import progress
function ccKeys(){ var k=[]; for(var i=0;i<localStorage.length;i++){ var key=localStorage.key(i); if(key&&key.indexOf('cc-')===0){ k.push(key); } } return k; }
function exportProgress(){
  var data={}; ccKeys().forEach(function(k){ data[k]=localStorage.getItem(k); });
  var payload={app:'claude-code-expert',version:1,exported:new Date().toISOString(),data:data};
  var blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='claude-code-expert-progress.json'; a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); },1000); toast('Progress exported');
}
function importProgress(){ var f=document.getElementById('impFile'); if(f){ f.click(); } }
function _handleImport(file){
  var r=new FileReader();
  r.onload=function(){
    try{
      var parsed=JSON.parse(r.result);
      var data=(parsed&&parsed.data)?parsed.data:parsed;
      if(!data||typeof data!=='object'){ throw new Error('bad'); }
      if(!confirm('Import this progress file? It overwrites your current progress on this device.')){ return; }
      Object.keys(data).forEach(function(k){ if(k.indexOf('cc-')===0){ localStorage.setItem(k,data[k]); } });
      toast('Progress imported \u2014 reloading\u2026'); setTimeout(function(){ location.reload(); },800);
    }catch(e){ alert('Could not import: that is not a valid progress file.'); }
  };
  r.readAsText(file);
}
(function(){ var f=document.getElementById('impFile'); if(f){ f.addEventListener('change',function(e){ if(e.target.files&&e.target.files[0]){ _handleImport(e.target.files[0]); } e.target.value=''; }); } })();

// Share certificate
function shareCertificate(){
  var nm=(document.getElementById('certName').value.trim())||'I';
  var url='https://meetbhatt2113.github.io/claude_expert/';
  var txt='\U0001F393 '+nm+' completed the Claude Code Expert interactive course \u2014 Level '+xpData.level+' \u00b7 '+xpData.total+' XP. Learn Claude Code free: '+url;
  if(navigator.share){ navigator.share({title:'Claude Code Expert',text:txt,url:url}).catch(function(){}); return; }
  if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){ toast('Share text copied'); },function(){ alert(txt); }); }
  else { alert(txt); }
}

// Module time estimate (cached)
var _modMin={};
function moduleMinutes(m){
  if(_modMin[m.id]!=null){ return _modMin[m.id]; }
  var words=0;
  m.lessons.forEach(function(l){ try{ words+=l.content().replace(/<[^>]+>/g,' ').trim().split(/\s+/).length; }catch(e){} });
  var min=Math.max(1,Math.round(words/200)); _modMin[m.id]=min; return min;
}

// Enter / Space activates custom role="button" elements (quiz options, cards, search results)
document.addEventListener('keydown', function(e){
  var t = e.target;
  if ((e.key === 'Enter' || e.key === ' ') && t && t.getAttribute && t.getAttribute('role') === 'button' && t.tagName !== 'BUTTON') { e.preventDefault(); t.click(); }
});

// Keyboard navigation (arrows / slash / escape)
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){ var mm=document.getElementById('resMenu'); if(mm){ mm.classList.remove('open'); } document.querySelectorAll('.moverlay.open').forEach(function(o){ o.classList.remove('open'); }); return; }
  var tag=e.target.tagName; if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'||e.target.isContentEditable){ return; }
  if(e.key==='/'){ e.preventDefault(); var sc=document.getElementById('srchIn'); if(sc){ sc.focus(); } return; }
  if(e.key==='ArrowRight'){ _navAdjacent(1); }
  else if(e.key==='ArrowLeft'){ _navAdjacent(-1); }
});
function _navAdjacent(dir){
  if(!currentLessonId){ return; }
  var flat=[]; MODULES.forEach(function(m){ m.lessons.forEach(function(l){ flat.push({mod:m,les:l}); }); });
  var idx=-1; for(var i=0;i<flat.length;i++){ if(flat[i].les.id===currentLessonId){ idx=i; break; } }
  if(idx<0){ return; } var t=flat[idx+dir]; if(t){ navTo(t.mod.id,t.les.id); }
}

// ── Scroll: progress bar + back-to-top ────────────────────────────────
window.addEventListener('scroll', function() {
  var scrollable = document.documentElement.scrollHeight - window.innerHeight;
  var pct = scrollable > 0 ? (window.scrollY / scrollable * 100) : 0;
  var fill = document.getElementById('rpfill');
  if (fill) fill.style.width = pct + '%';
  var btt = document.getElementById('bttBtn');
  if (btt) btt.classList.toggle('show', window.scrollY > 300);
});

// ── Keyboard shortcuts: 1-4 for quiz options ─────────────────────────
document.addEventListener('keydown', function(e) {
  if (['INPUT','TEXTAREA','SELECT'].indexOf(e.target.tagName) >= 0) return;
  var n = parseInt(e.key);
  if (n >= 1 && n <= 4) {
    var items = document.querySelectorAll('.q-item');
    for (var i = 0; i < items.length; i++) {
      var active = items[i].querySelectorAll('.q-opt:not(.disabled)');
      if (active.length > 0) { if (active[n-1]) active[n-1].click(); break; }
    }
  }
});

// ═══════════════════════════════════════════════════════════════════
// MODULES — each lesson.content is a lazy function called on render
// ═══════════════════════════════════════════════════════════════════

// ── Build Modals ──────────────────────────────────────────────────────
(function() {
  var gc = document.getElementById('glosContent');
  if (gc) {
    gc.innerHTML = GLOSSARY.sort(function(a,b){ return a.t.localeCompare(b.t); }).map(function(g) {
      return '<div class="gl-term"><dt>' + g.t + '</dt><dd>' + g.d + '</dd></div>';
    }).join('');
  }

  var cc = document.getElementById('csContent');
  if (cc) {
    cc.innerHTML = CHEAT_SHEET.map(function(s) {
      var rows = s.rows.map(function(r) {
        return '<tr><td><code style="background:transparent;border:none;padding:0;color:#a78bfa">' + r[0] + '</code></td><td>' + r[1] + '</td></tr>';
      }).join('');
      return '<h3 style="margin:1.25rem 0 .5rem">' + s.section + '</h3><table><thead><tr><th style="width:40%">Command</th><th>Description</th></tr></thead><tbody>' + rows + '</tbody></table>';
    }).join('');
  }

  var tc = document.getElementById('tsContent');
  if (tc) {
    tc.innerHTML = TROUBLESHOOTING.map(function(t) {
      return '<div class="ts-item"><div class="ts-q" role="button" tabindex="0" onclick="togTS(this)"><span>' + t.q + '</span><span style="font-size:.7rem">&#9660;</span></div><div class="ts-a">' + t.a + '</div></div>';
    }).join('');
  }
})();

// ── Init ──────────────────────────────────────────────────────────────
buildSidebar();
updateProgressUI();
initStreak();
updateXPUI();
renderBadgesGrid();
renderLeaderboard();
route();
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});}
