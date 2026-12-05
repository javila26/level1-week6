# Assignment 2: Fictional workshop finder

**Value:** 5 points.

**Due:** Sunday, December 6, 2026, 10:59 p.m. CST (America/Tegucigalpa).

This is an independent app inside the same public `level1-week6` repository as your daily exercises. Build your own fictional workshop collection, not a copy of the Community Learning Hub demo or a renamed daily exercise. The full assignment/rubric and study guides are in your Week 6 student pack.

## 1. Plan your app

- Theme and intended visitor: TODO
- User story (“As a ..., I want ..., so that ...”): TODO
- At least five observable acceptance criteria including initial display, matching, no match, reset, and keyboard use: TODO
- Three original fictional workshop objects: TODO
- Shared property names: `title` plus at least two useful properties you choose (for example `topic` and numeric `minutes`): TODO
- Planned exact queries for one match, multiple matches, and no match: TODO

Choose titles so a meaningful fragment can match at least two. Display each title and both useful properties. Keep the original array as the complete collection throughout searching. Do not collect real names, contact details, or other private information.

## 2. Edit the page

Edit `mini-project/index.html`, `style.css`, and `script.js` from the repository root. Save all files. Open this folder's `index.html` from Finder/File Explorer in your browser, or use your existing class preview. Refresh after saving. Use the browser Console; Node does not supply the page or `document`.

1. In HTML, keep the language/viewport metadata and useful document title. Add a header/main/footer, one clear h1, and short instructions explaining that an empty search restores all workshops.
2. Add a form with a visible label associated to its input ID, text input, and native submit button. Do not use `required` to block empty submission: empty is a valid reset. Add a result container and a polite visible status (`role="status"` or `aria-live="polite"`).
3. Keep external `style.css` and deferred `script.js` links relative to this folder. Do not use absolute machine paths or leading-root asset paths that lose the `/level1-week6/` project prefix on Pages.
4. Style for readable text, visible keyboard focus, wrapping, and usable controls at 320 px and 1280 px. No horizontal scrolling.

## 3. Write the collection, search, and render functions

1. In `script.js`, declare your three-object array with consistent properties. Keep data separate from DOM elements.
2. Define a named function such as `findWorkshops(items, query)` that accepts a collection and current query and returns a **new array**. Normalize query with `.trim().toLowerCase()`. Use `for...of` and `.push()` into a new results array when a lowercased title `.includes()` the normalized query. Blank/whitespace queries must return all items in a new array. Do not mutate/return the source array or replace the required loop with `.filter()`.
3. Keep DOM changes out of the search function. Define a separate render function accepting the supplied collection. Clear existing rows with `.replaceChildren()` before looping. Build rows with `document.createElement`, `.textContent`, and `.append()`; show the title plus at least two useful properties. Do not use `innerHTML`.
4. Show an accurate visible status for the current count and useful no-match feedback. A no-match search must remove all old rows. Render all three items on initial load.
5. Register the form's `submit` listener, call `event.preventDefault()`, read current input `.value`, call your search function, and render its returned collection. Enter and button submit must work without reloading. Preserve a usable input/focus after rendering.
6. Make an erased/empty submission restore all. No separate reset button is required. Test repeated searches so rows do not duplicate and original data remains intact.

## 4. Test locally

Complete the local table in [TESTS.md](TESTS.md) with actual observations: initial all, one/multiple/no matches, mixed case, surrounding spaces, blank and whitespace reset, repeated renders, original data preserved, labels, keyboard/focus, polite status, both widths, and no unexpected Console errors. Record the exact queries and any repair/retest. Never mark an unrun check as passed.

- Your actual function/element names: TODO
- Explain your object shape and displayed properties: TODO
- Trace one real query from form value to returned array to rows/status: TODO
- Explain why search returns data and render changes the DOM: TODO
- Local finding/repair or honest no-issue finding: TODO

## 5. Publish your app

1. Inspect `git status` and `git diff` for unintended/private files. Commit intended work, push, and inspect the latest files on GitHub. No artificial commit count is required.
2. In your own public student repository, choose Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save. Do not choose the mini-project directory as the source; the root landing page already links to it.
3. Wait for a successful deployment, open the actual site, and follow its mini-project link. The usual URL is `https://YOUR-USERNAME.github.io/level1-week6/mini-project/`. Verify it rather than leaving the example username. Check Pages/Actions and relative paths if it returns 404.
4. Complete the separate **deployed** table in TESTS.md at the live URL. Repeat the required behavior/keyboard/layout/Console checks there; local passes are not proof of a successful deployment.
5. Write the actual live URL here and in the root README. Record which source-code commit the tested deployment used. Commit/push the test notes and check the latest Pages status/site. Documentation may add a later commit; identify the source tested and retest if code changes.

- Root public repository URL: TODO
- Actual live mini-project URL: TODO
- Verified Pages branch/folder: TODO
- Tested source-code commit hash/URL: TODO
- Deployed browser/date: TODO
- Deployed findings and any repair/retest: TODO
- Final documentation pushed and latest Pages status/site checked: TODO
- Remaining issue or “no known remaining issue”: TODO

## 6. Readiness and Moodle submission

- [ ] Own theme/user story/criteria and three useful records are documented.
- [ ] Functions, form, safe rendering, all search states, and original data preservation work.
- [ ] Local and deployed tables contain real observations for all required checks.
- [ ] Labels, keyboard focus, polite status, and both widths are checked.
- [ ] Root landing navigation works, live URL is recorded, and latest source/notes are public on GitHub.
- [ ] No TODO in submitted app/notes is masquerading as completed work.

Open the root repository URL signed out/private to verify public access. Paste **only that root repository URL** into Moodle Assignment 2, and the **same URL separately** into Assignment 1. Finish the final submission action and check both entries show submitted. Do not paste a live/folder/profile URL or upload files/ZIPs/screenshots. Live URL and evidence stay in the repository.

The five-point rubric assesses purpose/collection (1), search (1), browser behavior/rendering/accessibility/layout (1.5), local verification/explanation (0.5), and published app/deployed evidence (1). No item-creation form, persistence, API, framework, npm, or sorting is required. Ask a TA with the file, input, expected result, observed result, and attempted repair if blocked.

[Back to root README](../README.md).
