# Decisions, and why

These were settled while the guide was written. Change one only if the owner asks, or if the reason no longer holds. If you do, update this file.

## The project

- **A support desk,** because it is a realistic mix of everything used at work: tables, stored procedures, forms, reports, an API and a customer app.
- **Two apps on one database.** Staff use an MVC app that calls the procedures directly. Customers use a Vue app that goes through a minimal API. This gives practice with both, and a real reason for CORS.
- **One shared class library, `SupportDesk.Core`,** decided in the plan in step 2, because the plan already names two apps that need the same rules. Step 2 shows the other choices a developer would weigh. Do not split it into more layers, such as `Domain` and `Application`: for one small project that adds projects without adding clarity.
- **Database first, with stored procedures called through Dapper,** as at work. Not Entity Framework.
- **Its own `Users` table, with bcrypt and a cookie.** Not ASP.NET Core Identity. The security ideas should be general, and not tied to one framework.
- **Plain CSS.** Not Bootstrap, Tailwind or another framework.
- **Latest versions, with default commands.** No version numbers in commands, unless a default is wrong. One example is `--xunit-version v3`, because the default is the older version.

## SQL Server

- **The image is `mcr.microsoft.com/mssql/azure-sql-db-server`.** It runs directly on Apple chips. Do not go back to the 2022 or 2025 image, which needs emulation on a Mac. GitHub Actions uses the ordinary 2025 image, because it is what runs at work.
- **It has gaps:** no `use`, no backup and restore, no SQL Server Agent, and no full-text search on Apple chips. The guide needs none of them.
- **The connection type in Rider is Azure SQL Database,** with `trustServerCertificate` set to `true`. As plain "Microsoft SQL Server", Rider warns about the language. Without the setting, it refuses the certificate.

## DbUp

- **Why it is used:** the same numbered SQL files must run on every copy of the database, once each. DbUp remembers which have run. It is an ordinary tool in .NET teams.
- **How it differs from the seed file:** migrations change the shape of every database, and the live one too. Seed data is only for the reader's own Mac.
- **It is a small console app,** because DbUp is a library and needs a program to run it.
- **The reader copies this code.** An earlier version asked the AI agent to write it, which added length to step 4 and a review before the reader knew how to do one.
- **Steps 1 to 6 are kept short,** because an early version had too much explanation. The rebuild files and `make db-reset` arrive in step 8, when there are tables to rebuild.

## Workflow

- **New files are given whole, ready to copy, and changes show only what changes,** with the whole file folded below. In December 2026 each file was built in small pieces. On 31 December 2026 the owner changed this, because the pieces made steps long and hard to follow. Goals are now one plain sentence with no file or method names, and steps no longer have "Why now". Step 22 was the first step written this way, and all of Part 1 followed the same day. Every line of code in Part 1 has a hover note, so the long lists of "What this code does" after each box became a few short sentences. On 1 January 2027 the notes were rewritten to stand alone and to say more, because a line repeated in a folded full file lost the line before it and made no sense. Lines of only brackets lost their notes. The same day, every `using` and `import` instruction moved after the code that needs it, with Rider or WebStorm offering the line, because that is how a developer works.
- **Steps are small, and each one ends with its tests passing.** The old step 10, which created the projects, the test fixture and the first page, is now steps 10 to 15. Each step says where the reader is and gives a numbered plan, before any code. Then each numbered part starts with **What you need** and **Why**, followed by numbered instructions such as "Create a class called…", each with its own box of code. `CLAUDE.md` describes the full shape.
- **Steps 1 to 18 commit to `main`. Branches and pull requests begin with step 19,** when there are tests worth protecting.
- **One feature is one branch, even when it takes several steps.** The first step creates the branch and says which step it joins `main` at. Each middle step ends with a push and a `step-NN` tag, and the last one ends with `FinishTheBranch`. A developer at work would not open a pull request for half a feature.
- **When a template or an earlier step made a file, the reader edits it,** and does not replace it: delete what is not needed, then add or change only the lines needed, with a "Show the full" fold. The owner asked for this in December 2026, because replacing a whole `Program.cs` is not what a developer does.
- **Git is done in Rider,** apart from `git init` and creating `.gitignore`, which happen in the terminal before the folder is opened.
- **The .NET apps run from Rider, and so do the tests.** On 1 January 2027 the owner asked for this, because it is how a developer with Rider works. `<RunApp>` starts an app from its run configuration, and `<ItShouldPass>` runs the tests in the **Unit Tests** window. The customer app starts from the arrow beside `dev` in WebStorm's `package.json`, and its tests run from WebStorm too. `make check` and `make migrate` stay in a terminal. Section 81 lists the terminal command for each. The READMEs still list `dotnet run`, because a README must work without Rider. Razor views come from **Option+Enter**, **Create Razor view**, and Vue components from WebStorm's **New**, **Vue Component**.
- **The end of a branch is split by where it happens:** in Rider, on GitHub, then in Rider again. The owner found it unclear, at step 24, which parts happened where.
- **Files that a tool generates are generated, then changed.** On 1 January 2027 the owner asked for the order and habits of a real developer. `.editorconfig` comes from `dotnet new editorconfig` in step 1, `global.json` from the xUnit template in step 10, and `Directory.Build.props` from `dotnet new buildprops` in step 16. C# files are made with Rider's **Add**, **Class/Interface**. The CI workflow starts from GitHub's .NET starter in step 17, which is committed on GitHub's website and brought into Rider with **Update Project**. That is the one commit made outside Rider. `global.json` fixes the SDK version, with `rollForward` set to `latestFeature`, and CI reads it.
- **Hot Reload is how a change reaches a running .NET app.** On 2 January 2027 the owner asked for the habits of a developer in Rider. Step 15 teaches **Apply changes**, then a refresh, with **Rerun** for what Hot Reload cannot apply, such as `Program.cs`. Steps still say **Rerun** where `Program.cs` changed.
- **Dependabot watches the packages,** from step 17, and the npm ones from step 53. It replaced `dotnet list package --vulnerable` in CI, which passes even when it finds a problem.
- **The API describes itself with OpenAPI,** in step 51, when all its endpoints exist. It uses Microsoft's package and Scalar for the page, in development only. Swagger UI is mentioned, because the reader may meet it at work.
- **Left out because the owner said so,** on 2 January 2027: jQuery, including its validation scripts, practice tasks about merge conflicts, and anything about releases in section 87.
- **The reader copies the code that suits AI, and does not ask the AI agent for it.** An agent's code is different every time, and later steps call it by its exact names and parameters. A reader's test fixture once had its parameters in another order, so the later tests would not compile. Each of these places has a folded note, "At work, this is a good job for AI", which says why and gives a message to send. When other code calls the result, that message lists the exact public members, because that is how a careful developer would ask.
- **The reader still uses an AI agent** for reviews and questions. How to review its changes is in section 86.
- **The guide works with any AI agent.** On 1 January 2027 the owner asked for the guide to name no agent, so the reader can use any agent that Air runs. The rules file is `AGENTS.md`, the shared standard that most agents read. Claude Code reads it too, but only when the project has no `CLAUDE.md`, so the guide never creates one. The guide uses Air's own controls, such as **New Session**, the mode menu, **Review Code** and the **Agent Sessions** window, and no agent's slash commands. Step 18 no longer uses one agent's permissions and hooks. The rule that merged migrations are frozen is enforced by `make check-migrations`, which `make check` and CI run, so it stops a person as well as an agent. Step 1 no longer ignores one agent's settings file.
- **Outside Part 1, the AI agent may write code against the reader's own tests.** The Practice plan's second attempt, the first test in section 84 and the messages in section 86 do this. Nothing later depends on that code, and it is how the reader will work at work.
- **The reader's own `AGENTS.md` says "Do only what I ask".** An earlier rule told the agent to write a failing test first. In step 4 it offered to create a test project that was not needed yet.
- **`make down` stops Docker only if no other container is running.** Step 67 uses `docker compose stop` instead, because it stops the database on purpose while the API is running.
- **The file must be called exactly `Makefile`.** On a Mac, `make` ignores `MakeFile`.

## Who writes what

- **The reader copies** almost everything in Part 1, and reads the explanation and the notes. A folded note marks what is good work for AI.
- **The reader types** six files in Part 1, marked **Type it**: the first repository, `CustomerTicketService`, the API client, the session store, `TicketView.vue` and `PasswordResetService`. Each says why.
- **In Part 2, the reader writes the solutions, and at the end of each area the tests too.** The other tasks give the test as one whole file. On 2 January 2027 these replaced tests in small pieces. Section 84 keeps its pieces, because it teaches how to write a test.
- **There is no `ITicketRepository`.** Interfaces arrive when there is a second version, as with `IEmailSender` in step 63.

## The site

- **Astro, with one MDX file for each page.** It is widely used for content sites, keeps each page short and readable, and builds plain HTML. Earlier versions put everything in one large HTML file, which was hard to read and to change.
- **No CMS.** The owner does not want one. The content is files in Git.
- **The design is the owner's choice.** It was carried over exactly from the first version. Do not restyle it.
- **The Contents panel on the start page is a map of the whole guide:** About this guide and step 1, the stages of Part 1, the Practice plan, and the groups of the Reference. The owner asked for this on 1 January 2027, when the start page's own sections moved to section 72.
- **Little JavaScript, and no framework in the browser.** The pages need only search, copy buttons, the contents on a phone and steps marked as done.
- **Marking a step as done marks all the earlier ones.** Undo clears only that step. It is remembered in the browser.
- **The Reference is numbered in the order of its groups:** About this project, By technology, Problems and setup, and Doing it well. On 1 January 2027 the owner moved "Start, stop and reset" to Problems and setup, moved "Terminal commands" to By technology, renamed "Every day" to "About this project", and moved everything below the top of the start page, from "What you will build" on, to section 72, "About this guide". The start page keeps its banner, the two Part cards and a link to section 72.
- **The Practice plan is the start page of Part 2,** at `/part-2/`, and not a numbered section. The owner asked for this on 1 January 2027, because the old start page of Part 2 only pointed to it.
- **Practice tasks branch from `main` and are merged.** On 2 January 2027 the owner asked for this, so that tasks can be done in any order without going back to a tag. Every solution must therefore still fit when the other tasks are already merged. The `step-67` tag is only for repeating a task.
- **There are 24 practice tasks, six in each area, a SQL warm-up and the pull request exercise.** That is enough. Add one only to fill a real gap.
- **Each step says what to start and stop.** Section 81 is for the practice tasks, and for coming back after a break.

## Never tested on a real machine

Written carefully from the documentation, but nobody has confirmed them. If the owner says that one works, remove it from this list.

- The packages `System.Security.Cryptography.Pkcs` and `Microsoft.Bcl.Cryptography`, which replace versions with known problems.
- The GitHub Actions file, `dependabot.yml`, and the steps on GitHub, including the **Advanced Security** page.
- The names of some menus in Rider, WebStorm and Air, which came from the JetBrains help pages. These include **Apply changes**, **.NET User Secrets**, **Create Razor view**, **Stop and Rerun**, WebStorm's **Vue Component**, **Run 'dev'** and **Run 'Tests in src'**, and the names of Rider's run configurations for `launchSettings.json`.
