# Devlog

Features and fixes that have landed on `main`, newest first.

## Unreleased

## v2.0.1

- No changes to the extension. First 2.x version submitted to AMO: CI couldn't submit v2.0.0.

## v2.0.0

- feat!: requires Firefox 140 or later (Firefox for Android 142)
- feat: Manifest V3 event page; the menu updates only while it opens, so nothing runs in the background between uses
- feat: Settings page for the max window threshold and repin option, replacing the injected prompt
- feat: split confirmation opens in its own small window and works on every page, including Firefox pages
- feat: needs only the menus, storage and theme permissions (activeTab dropped)
- feat: confirmation window uses the active Firefox theme's colors
- feat: splitting keeps each window's first tab in place instead of reopening every tab in a new window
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
