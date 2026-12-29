# Decisions, and why

These were settled while the guide was written. Change one only if the owner asks, or if the reason no longer holds. If you do, update this file.

## The project

- **A support desk,** because it is a realistic mix of everything used at work: tables, stored procedures, forms, reports, an API and a customer app.
- **Two apps on one database.** Staff use an MVC app that calls the procedures directly. Customers use a Vue app that goes through a minimal API. This gives practice with both, and a real reason for CORS.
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
- **The reader copies this code.** An earlier version asked Claude to write it, which added length to step 2 and a review before the reader knew how to do one.
- **Steps 1 and 2 were cut hard** because they had too much explanation. Keep them short. The rebuild files and `make db-reset` arrive in step 3, when there are tables to rebuild.

## Workflow

- **Steps 1 to 6 commit to `main`. Branches and pull requests begin with step 7,** when there are tests worth protecting.
- **Git is done in Rider,** apart from `git init` and creating `.gitignore`, which happen in the terminal before the folder is opened.
- **The reader copies the code that suits AI, and does not ask Claude for it.** Claude's code is different every time, and later steps call it by its exact names and parameters. A reader's test fixture once had its parameters in another order, so the later tests would not compile. Each of these places has a folded note, "At work, this is a good job for AI", which says why and gives a message to send. When other code calls the result, that message lists the exact public members, because that is how a careful developer would ask.
- **The reader still uses Claude Code** for reviews and questions. How to review Claude's changes is in section 45.
- **The reader's own `CLAUDE.md` says "Do only what I ask".** An earlier rule told Claude to write a failing test first. In step 2 it offered to create a test project that was not needed yet.
- **`make down` stops Docker only if no other container is running.** Step 23 uses `docker compose stop` instead, because it stops the database on purpose while the API is running.
- **The file must be called exactly `Makefile`.** On a Mac, `make` ignores `MakeFile`.

## Who writes what

- **The reader types** the tests, the SQL, the repositories, the rules and anything about access. These are the parts worth thinking about.
- **The reader copies** markup, CSS and repeated wiring, after seeing the pattern once. A folded note marks these as good work for AI.
- **There is no `ITicketRepository`.** Interfaces arrive when there is a second version, as with `IEmailSender` in step 21.

## The site

- **Astro, with one MDX file for each page.** It is widely used for content sites, keeps each page short and readable, and builds plain HTML. Earlier versions put everything in one large HTML file, which was hard to read and to change.
- **No CMS.** The owner does not want one. The content is files in Git.
- **The design is the owner's choice.** It was carried over exactly from the first version. Do not restyle it.
- **Little JavaScript, and no framework in the browser.** The pages need only search, copy buttons, the contents on a phone and steps marked as done.
- **Marking a step as done marks all the earlier ones.** Undo clears only that step. It is remembered in the browser.
- **Each step says what to start and stop.** Section 32 is for the practice tasks, and for coming back after a break.

## Never tested on a real machine

Written carefully from the documentation, but nobody has confirmed them. If the owner says that one works, remove it from this list.

- Steps 6 to 23 on .NET 11. They were tested on .NET 10, with a stand-in for SQL Server. Steps 1 to 5 of an earlier version did work on the owner's Mac.
- The packages `System.Security.Cryptography.Pkcs` and `Microsoft.Bcl.Cryptography`, which replace versions with known problems.
- The GitHub Actions file, and the steps on GitHub.
- The names of some menus in Rider, WebStorm and Air, which came from the JetBrains help pages.
