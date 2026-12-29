# Work Practice

The guide as a website, made with [Astro](https://astro.build). Each page is one readable file in `src/content/guide`.

## Run it
You need Node 22.23.4 or later (`node --version` shows yours). The first time, run this in the project folder:

```bash
npm install
```

Then press the green **Run** button for **Start the site** in WebStorm, or run:

```bash
npm run dev
```

It opens http://localhost:4321, and refreshes when you save. **Control+C** or the red button stops it.

## Change something
1. Commit anything of your own first, so that you can see what Claude changes.
2. Start Claude Code in Air, and ask for the change. It reads the rules in `CLAUDE.md` by itself.
3. Review the change, and look at the page.
4. Run `npm run build`, which checks every link. Then commit and push.

## Put it online
1. Push the project to GitHub.
2. In Netlify, choose **Add new project**, import the repository, and deploy. `netlify.toml` has the settings, so leave the rest as it is.

After that, each push to `main` updates the site.

The free plan allows a limited number of updates each month. Work on a branch, and merge when several changes are ready.

## Review the guide
Every few months, and after each new .NET in November, start a new Claude Code session in this folder and type:

```text
/review-guide
```

It checks best practice, new versions, security, changed menus and unclear writing. It gives you a list, and **changes nothing until you choose**. To review one part, name it: `/review-guide step 9`, or `/review-guide security`.

`docs/REVIEW.md` is the checklist. Edit it to change what a review looks at.
