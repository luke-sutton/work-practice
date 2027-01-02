# How to review the guide

Do this every few months, and after each new .NET, which comes out in November.

| In Claude Code, type | It reviews |
|---|---|
| `/review-guide` | Everything |
| `/review-guide step 25` | One step or section |
| `/review-guide security` | One subject |

**The aim is to change as little as possible.** Newer is not a reason by itself. Change something when it is wrong, unsafe, out of support, or clearly no longer what most teams do.

## 1. Look

Check each point against the official documentation, and not from memory.

- **Versions and support:** .NET, C#, Node, Vue, Pinia, Vite, TypeScript, xUnit, Dapper, DbUp, BCrypt.Net and Playwright. Is anything out of support, or about to be? Does a default command now give a different result?
- **Security:** known problems in packages, and current OWASP advice on passwords, bcrypt's work factor, cookies, CSRF and rate limits.
- **SQL Server:** is the Azure container still in preview? Has its name, or the list of what it cannot do, changed?
- **Tools:** menus and names in Rider, WebStorm, DataGrip, Air, Docker Desktop and GitHub. The guide names no AI agent, so check that it still does not, and that `AGENTS.md` is still the file that most agents read.
- **Best practice:** does a page still teach the usual way to do this at work?
- **Working with AI:** compare section 86, section 72 and every "At work, this is a good job for AI" note with the current Air documentation and the documentation of the common AI agents, and with how careful teams use AI now. Is each note still on a part that suits AI? Does a section without a note now suit one? Does each example message still ask the way a careful developer would: the result, the pattern to follow, the limits, a check it can run, and the exact public members that other code calls? AI should never write both a rule's tests and its code. Are the commands, modes and menus still right?
- **A better built-in way:** can a new feature replace code that the reader writes by hand, without hiding something worth learning?
- **Workarounds:** are the ones in `DECISIONS.md` still needed?
- **Clarity:** has wordiness crept back in? Is anything explained twice, or before it is needed?
- **External links.**
- **This site:** can Astro and the other packages be updated safely?
- **The owner's notes:** ask whether their work has changed its versions or tools, and what confused them.

## 2. Report before changing anything

List what you found, with the most important first. For each one give the step, what is wrong, the source, and what you suggest. Put it in one of three groups: **fix now**, **worth doing**, or **leave alone**. Then stop, and let the owner choose. In a scheduled run with nobody there, make only the "fix now" changes, on a branch, and open a pull request.

## 3. Change

Follow `CLAUDE.md`. Use one commit for each subject.

## 4. Test

`npm run build` checks the pages and the links, and not the guide's code. After a change to code, test it for real in a new folder outside this one. Follow the guide's own commands and boxes up to the step that changed, then build it and run its tests.

**In a full review, and after each new .NET or `create-vue`, build the whole of Part 1.** Follow every step from 1 to the end, run each step's tests, and run `make check` at the end. Reading is not enough: new templates and SDKs change what a default command gives, and that breaks steps that have not changed. Compare each "Show the full" fold with the file you built.

**Keep away from the owner's own project.** Give the test folder a different name, such as `sdtest`. Docker Compose names the container and the volume after the folder, so they are separate from the owner's. Change only the ports, and only in the test folder: SQL Server to `14333`, and the staff app to `5101`. Never run `docker desktop stop`, and stop only the programs that you started.

**Delete everything that you built when the review ends,** whether it passed or not: the test folder, its container, its volume and its network. Do this for every build in a review, not only the full one. Check with `docker ps -a` and `docker volume ls` that nothing of yours is left, and tell the owner that it has gone. The owner's reference copy, `support-desk-finished`, is not part of a review. Leave it alone.

## 5. Finish

- Update `DECISIONS.md`.
- Tell the owner which steps changed, and whether they need to do anything again in their own copy.
- Add a line below.

## Past reviews

| Date | What was checked | What changed |
|---|---|---|
| December 2026 | The guide was finished | |
| December 2026 | Built the whole of Part 1 on .NET 11 | Fixed steps 16 and 66, which failed to build, and wording in several steps |
| December 2026 | Tried every Part 2 task, the five bugs, the warm-up answers and the tests in section 84, including Playwright, on the finished project | Fixed the boxes of C# 3 and Vue 2, which did not say exactly what to replace |
| December 2026 | Built all 67 steps of Part 1 again, from an empty folder, after the steps were split, with `make check` at the end | Step 39 no longer runs a test before the solution builds. Clarified a note in step 22 and one in step 66. Updated the stale Compare folds in steps 48, 50, 57 and 63, and Check lines in steps 25 and 62 |
| 31 December 2026 | Built all 67 steps of Part 1 from an empty folder after the change to whole files, folds and hover notes, ran every SQL box, `make check` and the health check by hand | Shortened the longest hover notes, fixed a few that were wrong or copied from another step, and updated the start page |
| 2 January 2027 | Read the whole guide against how a developer works, then built Part 1 from an empty folder, with the tests at seven points, the OpenAPI page in a browser, Hot Reload through `dotnet watch`, and the solutions of MVC 4 and Vue 2 | Fixed `global.json` in step 10, the migration check, a reply to a missing ticket, an owner who is not staff, and the reset page for a signed-in customer. Added OpenAPI, Dependabot and Hot Reload. Part 2 gives whole tests |
| 2 January 2027 | Applied the solutions of all 22 practice tasks on top of each other, in order and in reverse, with the .NET and Vue tests, the formatting checks and the Vue build each time | Tasks now branch from `main` and are merged. Vue 4 no longer replaces lines from Vue 2. Added a SQL warm-up, SQL 6 and Vue 6 |
| 2 January 2027 | Applied all 24 practice tasks, in order and in reverse, and the two new ones alone, with the .NET tests and formatting check each time. Tried MVC 6 in a browser, and C# 6 with an address where nothing listens | Added MVC 6 and C# 6 |
