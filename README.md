# ASO Toolbox

A single-page tool that checks App Store metadata *before* App Store
Connect does. Live character counters for every field, plus a keyword
analysis that finds the mistakes everyone makes at least once.

## Why

Every app I've submitted, same ritual: write the metadata in a note, paste
it into App Store Connect, discover the subtitle is 34 characters, rewrite
it on the spot, worse than before. And the keyword field has its own set
of traps that nothing warns you about:

- **spaces after commas count.** `photo, editor, filter` wastes 2 of your
  100 characters compared to `photo,editor,filter`
- **words in your app name and subtitle are already indexed.** Repeating
  them in the keyword field is pure waste
- duplicates buy you nothing

This page checks all of that as you type.

## Limits it knows

| Field | Limit |
|---|---|
| App name | 30 |
| Subtitle | 30 |
| Keywords | 100 |
| Promotional text | 170 |
| Description | 4000 |

(Current as of mid-2026 — Apple changes these roughly never, but if they
do, they're all in one object at the top of `app.js`.)

## Running

Open `index.html`. No build step, no dependencies, no network requests —
which matters here, because you're typing the metadata of an unreleased
app into it.

MIT license.
