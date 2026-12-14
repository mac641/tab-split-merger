import { getSettings } from './settings.js'

// Normal windows in the same browsing mode (private or not) as the last focused one,
// plus that window and its active tab. Read once per action and passed along.
async function browserState() {
  const [focused, all] = await Promise.all([
    browser.windows.getLastFocused({ windowTypes: ['normal'] }),
    browser.windows.getAll({ windowTypes: ['normal'], populate: true })
  ])
  const current = all.find((win) => win.id === focused.id)
  return {
    current,
    active: current.tabs.find((tab) => tab.active),
    windows: all.filter((win) => win.incognito === focused.incognito)
  }
}

function setPinned(tabs, pinned) {
  return Promise.all(
    tabs
      .filter((tab) => tab.pinned)
      .map((tab) => browser.tabs.update(tab.id, { pinned }))
  )
}

// Pinned tabs can't leave the pinned area, so moving tabs are unpinned first and
// repinned afterwards. With Repin tabs off, every tab the action touches ends up
// unpinned, including tabs that stay put.
async function relocate(moving, touched, moveTabs) {
  const { repinTabs } = await getSettings()
  await setPinned(repinTabs ? moving : touched, false)
  await moveTabs()
  if (repinTabs) {
    await setPinned(moving, true)
  }
}

async function focusTab(tabId) {
  const tab = await browser.tabs.update(tabId, { active: true })
  await browser.windows.update(tab.windowId, { focused: true })
}

// The windows a split works on: all of them, or only the one it started from
function splitTargets(scope, origin, windows) {
  return scope === 'all' ? windows : [origin]
}

// Splitting keeps each window's first tab and moves every other tab out
function tabsToSplit(windows) {
  return windows.flatMap((win) => win.tabs.slice(1))
}

// Split right away, or ask first when it would open more windows than the threshold
async function requestSplit(scope, state) {
  const { current, windows } = state
  const count = tabsToSplit(splitTargets(scope, current, windows)).length
  const { threshold } = await getSettings()
  if (count <= threshold) {
    return split(scope, current.id, state)
  }

  // Center the dialog over the window the split started from; otherwise the OS places it
  const width = 440
  const height = 200
  const params = new URLSearchParams({ scope, windowId: current.id, count })
  await browser.windows.create({
    type: 'popup',
    url: browser.runtime.getURL(`pages/confirm.html?${params}`),
    width,
    height,
    left: Math.round(current.left + (current.width - width) / 2),
    top: Math.round(current.top + (current.height - height) / 2)
  })
}

// scope is 'all' or 'current'; windowId is the window the split started from.
// From the confirmation window, state is read fresh since windows may have changed meanwhile.
export async function split(scope, windowId, state) {
  const { windows } = state ?? (await browserState())
  const origin = windows.find((win) => win.id === windowId)
  if (!origin) {
    return
  }
  const targets = splitTargets(scope, origin, windows)
  const moving = tabsToSplit(targets)
  const activeTab = origin.tabs.find((tab) => tab.active)

  await relocate(
    moving,
    targets.flatMap((win) => win.tabs),
    () =>
      Promise.all(
        moving.map((tab) => browser.windows.create({ tabId: tab.id }))
      )
  )
  await focusTab(activeTab.id)
}

// Move every tab into the window that already has the most tabs
async function merge({ active, windows }) {
  const target = windows.reduce((a, b) =>
    b.tabs.length > a.tabs.length ? b : a
  )
  const moving = windows
    .filter((win) => win !== target)
    .flatMap((win) => win.tabs)

  await relocate(
    moving,
    windows.flatMap((win) => win.tabs),
    () =>
      browser.tabs.move(
        moving.map((tab) => tab.id),
        { windowId: target.id, index: -1 }
      )
  )
  await focusTab(active.id)
}

// 'left' moves the active tab and everything left of it; 'right' moves everything right of it
async function move(direction, { current, active }) {
  const moving = current.tabs.filter((tab) =>
    direction === 'left' ? tab.index <= active.index : tab.index > active.index
  )

  await relocate(moving, moving, async () => {
    const [first, ...rest] = moving
    const win = await browser.windows.create({ tabId: first.id })
    if (rest.length > 0) {
      await browser.tabs.move(
        rest.map((tab) => tab.id),
        { windowId: win.id, index: -1 }
      )
    }
  })
  if (direction === 'left') {
    await focusTab(active.id)
  }
}

// The single list of actions. Keys are the menu item IDs and the command names in
// manifest.json; available() decides menu visibility and whether a shortcut runs.
export const ACTIONS = {
  splitCurrentTabs: {
    title: 'Split tabs in current window',
    available: ({ current }) => current.tabs.length > 1,
    run: (state) => requestSplit('current', state)
  },
  splitAllTabs: {
    title: 'Split tabs in all windows',
    available: ({ windows }) =>
      windows.length > 1 && windows.some((win) => win.tabs.length > 1),
    run: (state) => requestSplit('all', state)
  },
  moveLeft: {
    title: 'Move all tabs located on the left',
    available: ({ active }) => active.index > 0,
    run: (state) => move('left', state)
  },
  moveRight: {
    title: 'Move all tabs located on the right',
    available: ({ current, active }) => active.index < current.tabs.length - 1,
    run: (state) => move('right', state)
  },
  mergeWindows: {
    title: 'Merge windows',
    available: ({ windows }) => windows.length > 1,
    run: merge
  }
}

// Which actions apply right now, as { id: boolean }
export async function availability() {
  const state = await browserState()
  return Object.fromEntries(
    Object.entries(ACTIONS).map(([id, action]) => [id, action.available(state)])
  )
}

export async function runAction(id) {
  const action = ACTIONS[id]
  if (!action) {
    return
  }
  const state = await browserState()
  if (action.available(state)) {
    await action.run(state)
  }
}
