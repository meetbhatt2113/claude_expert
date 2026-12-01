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
  {id:'gs-install', title:'Installation Guide', tags:'install npm node setup authentication api key',
   goal:'Install Claude Code on your computer and authenticate successfully',
   content: function() { return [
    '<h2>What You Need</h2>',
    '<ul><li><strong>Node.js</strong> version 18 or higher</li><li><strong>npm</strong> (comes with Node.js)</li><li>An <strong>Anthropic account</strong> (free tier works)</li><li>A <strong>terminal</strong></li></ul>',
    cal('warn','Windows Users','On Windows, use <strong>PowerShell</strong> or <strong>Command Prompt</strong>. Some commands differ slightly.'),
    '<h2>Step 1 &mdash; Install Node.js</h2>',
    '<p>Go to <strong>nodejs.org</strong>, download the LTS version, and run the installer.</p>',
    cb('bash','node --version\nnpm --version','Terminal &mdash; verify Node.js'),
    '<h2>Step 2 &mdash; Install Claude Code</h2>',
    cb('bash','npm install -g @anthropic-ai/claude-code','Terminal'),
    '<p>The <code>-g</code> flag installs it <strong>globally</strong> so you can use <code>claude</code> from any folder.</p>',
    '<h2>Step 3 &mdash; Verify</h2>',
    cb('bash','claude --version','Terminal'),
    '<h2>Step 4 &mdash; Authenticate</h2>',
    '<p>Run <code>claude</code> for the first time. It will open a browser to log in with your Anthropic account:</p>',
    cb('bash','claude','Terminal &mdash; first run'),
    '<p>Or set your API key as an environment variable:</p>',
    cb('bash','# macOS / Linux\nexport ANTHROPIC_API_KEY="sk-ant-..."\n\n# Windows PowerShell\n$env:ANTHROPIC_API_KEY="sk-ant-..."','Terminal &mdash; API key'),
    cal('warn','Keep Your Key Secret','Never put your API key in code you will commit to GitHub. Use environment variables.'),
    exbox(['Open your terminal','Run <code>node --version</code> &mdash; you should see v18+ ','Run <code>npm install -g @anthropic-ai/claude-code</code>','Run <code>claude --version</code> to confirm','Run <code>claude</code> and authenticate'],'Hands-On: Install Claude Code'),
    expd('npm says permission denied','On macOS/Linux try: <code>sudo npm install -g @anthropic-ai/claude-code</code><br>Or use nvm (Node Version Manager) to install Node without needing sudo.'),
    quizBlock([
      {q:'What flag installs Claude Code globally?',opts:['-l local','-g global','-s save','-d dev'],ans:1},
      {q:'Where should you NOT put your API key?',opts:['In an environment variable','In a .env file','Hardcoded in source code','In a secrets manager'],ans:2}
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
    cb('bash','  Claude Code v1.x.x\n  Working in: /path/to/project\n\n> ','Claude Code is ready'),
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
  {id:'adv-mcp', title:'MCP Integrations', tags:'MCP model context protocol server tools integration external github database',
   goal:'Understand MCP and how to connect Claude Code to external tools and services',
   content: function() { return [
    '<h2>What is MCP?</h2>',
    '<p><strong>MCP</strong> (Model Context Protocol) is an open standard that lets Claude connect to external tools and data sources. MCP servers are the plugs; Claude Code is the socket. Each plug gives Claude new capabilities.</p>',
    '<ol><li>An <strong>MCP server</strong> runs on your machine (or remotely)</li><li>Claude Code connects to it via <code>settings.json</code></li><li>The server exposes <strong>tools</strong> that Claude can call</li><li>Claude calls these tools as part of answering your prompts</li></ol>',
    '<div class="sfile"><div class="sfile-name">&#128196; .claude/settings.json</div>' +
    cb('json','{\n  "mcpServers": {\n    "github": {\n      "command": "npx",\n      "args": ["-y", "@modelcontextprotocol/server-github"],\n      "env": { "GITHUB_TOKEN": "$GITHUB_TOKEN" }\n    },\n    "filesystem": {\n      "command": "npx",\n      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/your/project"]\n    }\n  }\n}','settings.json with MCP') + '</div>',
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
      'Add it to <code>.claude/settings.json</code> under <code>mcpServers</code>',
      'Start Claude Code and ask a question that uses the new server',
      'Example with GitHub: <code>What are the open issues in this repo?</code>'
    ],'Hands-On: Connect an MCP Server'),
    quizBlock([
      {q:'What does MCP stand for?',opts:['Multi-Claude Processing','Model Context Protocol','Machine Connection Plugin','Modular Claude Plugin'],ans:1},
      {q:'Where do you configure MCP servers?',opts:['CLAUDE.md','package.json','.claude/settings.json','~/.npmrc'],ans:2}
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
        '<span class="ms-chk" onclick="togMS(\'' + m.id + '\')" title="Toggle complete">' + (done ? '&#9989;' : '&#11036;') + '</span>' +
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

]; // end MODULES

// â”€â”€ Glossary â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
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
  {t:'Environment variable', d:'A value stored in your shell session (not in code) used to configure applications without hardcoding sensitive values.'}
];

// â”€â”€ Cheat Sheet â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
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

// â”€â”€ Troubleshooting â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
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
