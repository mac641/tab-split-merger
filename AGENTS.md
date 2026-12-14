# AGENTS.md

Firefox WebExtension that splits tabs into windows and merges them back.

## Goal

Keep the extension _lean_: no build step and no runtime dependencies, the fewest permissions, and an event-driven background page that works only in response to an event. When two approaches both work, choose the simpler one that runs faster.

- No host permissions, by design. The background page can't show dialogs, so `confirm`/`prompt` are injected into the active tab via `activeTab` (`config-manager.js`).

## Checks

- `npx web-ext lint` (what CI runs)
- `npx web-ext run` to try it in a fresh Firefox profile
- `npx prettier --write <files>` (config in `.prettierrc`)

## Linked names

The menu item IDs in `background/menu-manager.js` double as the command names in `manifest.json`. `docs/docs.md` documents every menu item, shortcut and setting. When you rename or add one, update all three.

## Git

PRs land on `main` with **rebase and merge**, so every branch commit lands on `main` unchanged. Keep each commit atomic.

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `ci:`, `docs:`, …). Every `feat` and `fix` commit adds a line under `## Unreleased` in `docs/devlog.md` in that same commit.

Releases: bump `version` in `manifest.json`, move the `## Unreleased` lines under a `## v<version>` heading, then push a `v<version>` tag. CI publishes to AMO only on `v*` tags.

When suggesting a commit, follow `docs/agents/commits.md`.

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues (`mac641/tab-split-merger`) via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
