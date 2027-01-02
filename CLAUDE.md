# Work Practice

A website that teaches by building. The reader makes a support desk with SQL Server, Dapper, .NET MVC, a .NET minimal API, Vue and plain CSS (Part 1, steps 1 to 67). Then they practise on it (Part 2, the Practice plan and sections 68 to 71) and look things up (Reference, sections 72 to 87).

**The owner of this project is also its reader.** They use this technology at work, and are working through the guide while asking for changes. It should let them pick up any part of the stack calmly and with confidence.

Read `docs/DECISIONS.md` before you change what the guide teaches or which tools it uses. Those choices were made on purpose.

## The rules that matter most

1. **Clear, concise and simple to follow.** This is the strongest rule. For each sentence, ask: does the reader need this to do or understand this step? If not, cut it, move it to the step that first needs it, or move it to the Reference. When you add something, look for something to remove.
2. **The order of a real developer.** Nothing is created before it is needed. The reader never jumps between pages to finish a step.
3. **Only tools and habits that are normal at work.** If a tool is not part of an ordinary .NET and Vue workflow, leave it out.
4. **Each step ends with something that works,** with its tests passing.
5. **Change only what was asked.** If you notice something else, say so and leave it. The reader has already built some steps, so say which steps changed, and whether anything must be done again.

## How it is written

- Plain, simple British English, in short sentences. Say "you". No jokes, no hype, and no "simply" or "just".
- Say why before how, in the `**Why:**` of each numbered section. Steps have no "Why now".
- **The `goal` of a step is one short, plain sentence.** The page shows it in a coloured box. It says what the reader will do, in everyday words, by naming the part of the app and what it will do afterwards, such as "Update the SQL Server stored procedure so that it sorts the tickets…", "Update the MVC staff app so that staff can…" or "Add a Pinia store to the Vue customer app…". Name the exact part of the stack: the MVC staff app, the minimal API, the Vue customer app, the shared C# class library, the SQL Server database or a stored procedure, the xUnit tests. It names no files, classes or methods.
- **Keep steps small.** Each step builds one thing, and ends with its tests passing.
- **Every Part 1 step has the same shape,** so that the reader always knows what they are doing and why before they do it:
  1. `### Where you are`: what the last steps built, what is still missing, and what this step adds. The first step of a branch also lists the steps that share it, and says where it joins `main`. Add a diagram if it helps.
  2. `### The plan for this step`: a short numbered list.
  3. A numbered section for each item in the plan, such as `### 1. Start a branch` or `### 3. Send the filter to the procedure`. Each starts with `**What you need:**`, then `**Why:**` or `**How it works:**`. Then come numbered instructions such as "**1. Create a class called `X`.**", each with its own box, and an explanation after the box. End a section with a `**Check:**` that says what works now, and what still fails and why. Running a test or an app is a numbered instruction too: start it, open the page, then the **Check:**.
  4. `### Save your work`, with the commit and the tag. The last step of a branch ends with a numbered section that holds `<FinishTheBranch>` instead.
  5. `### Remember`: one or two lines.

  Headings are numbered, so their links include the number, such as `#3-send-the-filter-to-the-procedure`. If you rename a heading, fix the links to it.
- **A new file is one box with the whole file, ready to copy.** It is not built up in pieces.
- **A change to an existing file shows only the lines that are added or changed,** each change in its own box, with a note that says where it goes. Below the change, a folded `<details>` called **Show the full `X`** holds the whole file as it is after the change, in a `copy` box with the note "replace everything in the file". When several changes to one file come together in one section, one fold after the last of them is enough. Replace a whole file only when almost nothing of it is kept.
- **Every change to code goes in a box,** including deletions, a new comma, and a value changed in a query that the reader runs again. Never describe a change only in a sentence. To delete lines, show them in a `delete` box. When a deletion sits next to lines that change, a `type` box that replaces the whole block also works.
- **Every `using` or `import` line gets its own instruction and box,** which comes *after* the code that needs it, because a developer writes the code and lets the IDE add the line. Write it as "**3. Add the `using` line.** Rider underlines `ILogger` in red. Click it, press **Option+Enter**, and Rider adds this line at the top of the file:". Never tell the reader to add one first, and never put one in a sentence after a box, where it is easy to miss.
- **The reader is a beginner.** Start each section with the question a developer would ask, and say where the answer comes from: earlier code, SQL tried by hand first, or the documentation to search. Where it helps, end a section with a **Check:** the reader can see.
- After a box of code, explain each new piece of syntax or idea the first time that it appears in the guide, as `**What this code does, line by line**`, or `**What this code does:**` when there is only one thing. Do not explain the same thing twice: in later steps, explain only what is new.
- **Explain code fully in the text, and not only in the hover notes.** The owner found step 14 hard to follow when a lot of new code came with one dense paragraph. Part 4 of step 14 is the model to copy:
  - Say what is missing now, and what the new code adds, before the box.
  - After the box, use a short list with one point for each new piece. Do not put several ideas in one paragraph.
  - When things happen in order, such as a form being sent, use a numbered list that follows it from start to finish.
  - When there are several cases, or a before and an after, use a small table.
  - If one line does several things, show it written out in steps, in a `read` box.
  - Replace the old sentences, so that nothing is said twice.
- **The reader is new to SQL.** Explain each SQL idea, such as a constraint, a join or a transaction, in the text of the step where it first appears. A hover note is not enough by itself.
- **Use the usual name for a thing, so that the reader learns it.** Say "model", "view model", "DTO", "constructor", "property", "field", "lambda expression", "middleware", "endpoint" or "lifecycle hook" when describing one, in the text and in the notes. Define the word in the text the first time that it appears.
- **When a tool first appears, say why it is used,** in a `**Why Dapper:**` line: what it does for this project, why it is a good choice, and what the reader may meet at work instead.
- **The first time that a method from a library appears, say which library it comes from,** such as "`QuerySingleAsync`, from Dapper, runs…". For ASP.NET Core and Vue, do this for the first method from each part, such as MVC, minimal APIs or Vue Router, and not for every one.
- The reader is not very experienced with unit tests. Explain tests simply, because a test says what "correct" means.
- When you name an idea, use `<Principle>` or `<Pattern>`. A pattern always says **Use it when**. Section 79 links to these notes by their titles, so do not rename one without changing the link.
- Every box of code has a label, and every file has its exact name and folder.
- Say when something should be **left out** of Git. Do not tell the reader to commit after every file.

## What the guide teaches the reader to do

- **Terminal:** create projects and add packages, `git init`, create `.gitignore`, and run `make`. Use default commands with no version numbers and no flags that are not needed.
- **Generate files, then change them:** when `dotnet new`, `npm create vue` or another standard generator makes a file, such as `.gitignore`, `.editorconfig` or `Directory.Build.props`, the reader runs it and then changes only what the project needs. Write a file by hand only when nothing normal at work generates it, or when the generated file would be mostly deleted.
- **Rider:** commits, pushes, branches, pull requests, tags and conflicts. Also SQL, in the **Database** window, with an **Azure SQL Database** connection. The .NET apps start from Rider's run configurations. A change reaches a running app with Hot Reload, **Apply changes**, or with **Rerun** when `Program.cs` changed. The tests run in Rider's **Unit Tests** window. C# files come from **Add**, **Class/Interface**, and views from **Option+Enter**, **Create Razor view**. `make check` and the `make` commands stay in a terminal.
- **GitHub's website:** only reading, checking and merging pull requests, rulesets, issues, and the starter workflow in step 17.
- **WebStorm:** the Vue app, which starts from the arrow beside `dev` in `package.json`, with its tests run from the **Project** panel. Git still happens in Rider.
- **An AI agent in Rider's Air, whichever one the reader chooses:** for reviews and questions. The guide names no agent, and says "your AI agent". Its rules file is `AGENTS.md`, and it uses Air's own controls, not one agent's slash commands, settings or hooks. In Part 1 the reader does not ask it for code. In Part 2 and the Reference, some exercises have the agent write code against the reader's own tests, because that is how they will work at work. Any section that would be a good job to hand to AI has a folded note, "At work, this is a good job for AI", which says why and gives an example of the message a developer would send. When other code calls the result, the message lists the exact public members.
- **Start and stop:** `make up` and `make down` also start and stop Docker. Wherever the guide tells the reader to start them, it also says to run `make down` when they are done. In Part 1, "Ending a session" already does this.

## Where things are

It is a static site made with [Astro](https://docs.astro.build). There is no CMS and no database. **Do not add one, and do not change how the site looks, unless the owner asks.**

| Path | What it is |
|---|---|
| `src/content/guide/part-1` | One file for each step: `19-filter-tickets-in-the-procedure.mdx` is step 19 |
| `src/content/guide/part-2`, `reference` | One file for each practice section and each lookup page |
| `src/content/guide/stages` | The page at the start of each stage of Part 1: `stage-2.mdx` is stage 2. It sums up the stage, and the page lists its steps by itself. The stage names are in `src/lib/guide.ts`. |
| `src/content/guide/start.mdx` | The line below the top of the start page, which points to section 72. The top of that page is in `src/pages/index.astro`. How the guide works, what to install and what the labels mean are in section 72, `reference/72-about-this-guide.mdx`. |
| `src/content/guide/practice.mdx` | The Practice plan, which is the start page of Part 2, at `/part-2/`. `src/pages/part-2.astro` shows it. |
| `src/components` | The parts that the pages use, such as `Box` and `Pattern` |
| `src/layouts/Site.astro` | The header, the contents and the frame of every page |
| `src/styles/site.css`, `src/scripts/site.js` | The look, and what happens in the browser |
| `src/lib` | Small helpers. `check-links.mjs` stops the build if a link goes nowhere. |

**To change what the guide says, you only need `src/content/guide`.**

## Commands

- `npm run dev` shows the site at http://localhost:4321, and refreshes when a file is saved. The owner usually has it running, so do not start a second one.
- `npm run build` builds the site into `dist`, and checks every link. **Run it after every change.**

Do not commit or push unless you are asked. The owner reviews and pushes in the IDE, and Netlify then updates the site.

## How a page is written

Pages are Markdown, with a few components. No page needs to import them.

The top of each file has its settings. `src/content.config.ts` explains them all. In Part 1, the page adds the folded "Starting a session" at the top and "Ending a session" at the bottom by itself, from these settings. Below "Starting a session", it also adds a folded "Files in this step", which it reads from the `create` and `open` paths of the step's boxes, so keep those paths exact:

- `webstorm`: the step uses WebStorm.
- `agent`: the step asks your AI agent for something.
- `apps`: the apps that are still running at the end: `staff`, `api` or `customer`.

### Boxes of code

```mdx
<Box type create="SupportDesk.Core/Tickets/Ticket.cs" note="a few more words, with `code` if you like">

(a normal Markdown code block, with an empty line above and below)

</Box>
```

The first word says what the reader does:

| Word | Label | Add |
|---|---|---|
| `type` | Type it | `create` or `open`, with the path of the file |
| `copy` | Copy it | The same |
| `agent` | Your AI agent writes this | The same. Not used: the reader copies this code instead. |
| `solution` | Solution, in Part 2 | The same |
| `read` | Just read | `file`, if it shows a real file |
| `delete` | Delete it | `open`, with the path of the file. The box shows the lines to delete, and `note` says where they are. It has no copy button. |
| `run` | Run in Terminal | `in="support-desk"`, the folder |
| `sql` | Run in query console | |
| `ask` | Ask your AI agent | `session="new"`, `"second"` or `"same"` |

- Use `create` the first time that a file appears in the guide, and `open` after that.
- **A note on a line:** end the line with two spaces and `//? what this line does`, in any language. The build takes the note out of the code, so Copy still copies clean code, and shows it when the reader hovers over or taps the line. A line with the same text later on the page, such as in a folded full file, gets the same note, so write each note once. **Each note stands alone:** it says what its own line does, in plain words, and never leans on the line before or after it, such as "…and then this", because the same line may appear elsewhere on its own. Start with what the line does, such as "Joins only the tickets in this category." Never start with a label for where the line sits, such as "Part of a diagram:", "Part of the policy:", "In the sample JSON:" or "An outline of…", and never say whether the reader should type it. That holds in **Just read** boxes too. A note can be a few sentences. Put ` ¶ ` between sentences to show them as short paragraphs, such as what the line does, then the syntax that it uses. **Lines that hold only brackets or punctuation,** such as `{`, `}`, `);` or `/>`, get no note. Every other line in Part 1 has one.
- The site hides the file line of a box when the box before it, under the same heading, opens the same file. It also removes empty lines at the start of a code block, and the indent that all its lines share. Paths start from the main folder, `support-desk`.
- Add `newFolder` if the folder is new, or `fromTemplate` if `dotnet new` or `npm create vue` made the file.
- `note` says where the code goes, such as "add below the constructor" or "replace everything in the file". It must point to exactly one place in the file as it is at that step. Write "above the `ShowAsync` method", and not "above `ShowAsync`", which could also mean a line that calls it. Quote the whole line if you need to.

### The other components

| Component | What it is |
|---|---|
| `<Rider branch="…" />`, `commit`, `push`, `tag` | Something to do with Git in Rider. `branch` also says how to create it from `main`. Add `noSteps` where the page says how. `tag` also says to push, so put a `commit` before it, not a `push`, and the commit and its tag go to GitHub together. Add `tagOnly` where there is no commit to push. |
| `<ItShouldFail />`, `<ItShouldPass />` | Run the .NET tests in Rider. Add `vue` for the customer app's tests, in WebStorm. |
| `<RunApp staff />`, `api`, `both` or `customer` | Start an app. The .NET apps start from Rider's run configurations, with a note about the debugger. `both` is the `Staff and API` configuration from step 45. `customer` starts the Vue app from WebStorm. |
| `<Principle name="…">`, `<Pattern name="…">` | A note. Section 79 links to it by its name, so if you change a name, change that link. |
| `<FinishTheBranch step={19} branch="…" message="…" description="…" />` | The end of a branch, from step 19: in Rider, on GitHub, then in Rider again |
| `<SampleAccounts staff />`, `<SampleAccounts customer />` or both flags | Folded sign-in details for the local sample data |
| `<Checklist>`, `<Label kind="type">` | A list to tick off, and a label on its own |
| `<Task id="sql-1" href="…">`, `<TaskDone id="sql-1" />`, `<PracticeProgress />` | A practice task in the Practice plan's table, the button at the end of it, and the count above the table |

A folded part is ordinary HTML: `<details>`, then `<summary><strong>Show the solution</strong></summary>`, an empty line, the text, and `</details>`.

Links start from the root: `[step 4](/part-1/04-start-sql-server/#1-describe-the-container)`. In ordinary text, write `{` and `<` inside backticks, because MDX reads them as code.

### Things to keep in step

- Leave duration estimates and "good place to pause" markers out of the site.
- **"Show the full `X`"** shows a whole file after a change. If you change a box, change this copy too, in this step and in later ones.
- **The Practice plan's table,** at the start of Part 2 in `src/content/guide/practice.mdx`, has a `<Task>` for every task, and each one ends with a `<TaskDone>` with the same `id`. Add both when you add one.
- **In Part 2,** a given test is one whole `copy` box. The last tasks of each area (5 and 6 in each) give no test: they ask questions that lead to one, and the test is in the solution. Tasks are merged into `main` in any order, so a solution must not replace lines that another task changes.
- **A new setup file,** such as a config file, needs a row in the project files table in section 73.
- **A new page** needs a number, and the file name is its address. Renaming a file changes its address, so change the links to it.

## When you change code in the guide

- The code must work in the order that it appears, and later boxes may depend on it. `npm run build` checks the pages and links, but **nothing here compiles or runs the guide's code**. Say so, or test it properly as `docs/REVIEW.md` describes.
- Update every place that mentions the same thing: the explanation, the finished project's README, the practice tasks and the lookup pages.
- If the number of tests changes, search for the old number and update it.

## Reviews

`/review-guide` reviews the whole guide for outdated technology, security, best practice and unclear writing. `docs/REVIEW.md` is its checklist. Edit that file to change what a review looks at.

## When you reply

Lead with the answer, and keep it short. Say what changed, in which steps, what you checked, and what you could not check. Never claim that something was tested when it was not.

If the owner corrects your style or a choice, offer to add it to this file or to `docs/DECISIONS.md`.
