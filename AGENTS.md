# AGENTS.md

Firefox WebExtension that splits tabs into windows and merges them back.

## Goal

Keep the extension _lean_: no build step and no runtime dependencies, the fewest permissions, and an event-driven background page that works only in response to an event. When two approaches both work, choose the simpler one that runs faster.

- Manifest V3 event page (`background/background.js`): register every listener at the top level, keep no state in memory between events (settings live in `storage.local`), and create menus only in `runtime.onInstalled`.
- No host permissions and no script injection, by design. Dialogs and settings are extension pages in `pages/`.
- `pages/pages.css` copies Firefox's design tokens (Nova, read from about:addons in Firefox 162), because extension pages can't use them directly. When Firefox's look changes, re-read the tokens and update that file.

## Checks

- `npx web-ext lint` (what CI runs)
- `npx web-ext run` to try it in a fresh Firefox profile
- `npx prettier --write <files>` (config in `.prettierrc`)

## Linked names

The action IDs (the keys of `ACTIONS` in `background/actions.js`, which the menu is built from) double as the command names in `manifest.json`. `docs/docs.md` documents every menu item, shortcut and setting. When you rename or add one, update all of them.

## Git

PRs land on `main` with **rebase and merge**, so every branch commit lands on `main` unchanged. Keep each commit atomic.

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `ci:`, `docs:`, …). Every `feat` and `fix` commit adds a line under `## Unreleased` in `docs/devlog.md` in that same commit.

Releases: bump `version` in `manifest.json`, move the `## Unreleased` lines under a `## v<version>` heading, then push a `v<version>` tag. On `v*` tags CI submits the version to AMO; create the GitHub release by hand with generated notes (`gh release create v<version> --generate-notes`).

When suggesting a commit, follow `docs/agents/commits.md`.

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues (`mac641/tab-split-merger`) via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
