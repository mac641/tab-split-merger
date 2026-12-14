# Devlog

Features and fixes that have landed on `main`, newest first.

## Unreleased

- fix: merge waits for all tabs to move before repinning them
- fix: max window threshold only accepts whole numbers of 0 or more
- fix: Repin tabs checkbox shows the saved setting after a restart
- fix: Help menu item opens the docs on the `main` branch instead of `master`

## v1.2.2

Baseline: what the extension already did when this log started.

- feat: split tabs in the current window, or in all windows, into separate windows
- feat: merge all windows into the one with the most tabs
- feat: move the tabs left of the active tab (including it), or right of it, into a new window
- feat: keyboard shortcuts for split, merge and move
- feat: setting to repin pinned tabs after split/merge
- feat: configurable window threshold before asking for confirmation when splitting
