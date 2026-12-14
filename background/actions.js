import { getSettings } from './settings.js'

// Normal windows in the same browsing mode (private or not) as the last focused one
async function browserWindows() {
  const focused = await browser.windows.getLastFocused({
    windowTypes: ['normal']
  })
  const windows = await browser.windows.getAll({
    windowTypes: ['normal'],
    populate: true
  })
  return {
    current: windows.find((win) => win.id === focused.id),
    windows: windows.filter((win) => win.incognito === focused.incognito)
  }
}

// Pinned tabs can't leave the pinned area, so moving tabs are unpinned first.
// With Repin tabs off, every tab the action touches ends up unpinned, including tabs that stay put.
function unpinBeforeMove(moving, touched, repinTabs) {
  return setPinned(repinTabs ? moving : touched, false)
}

function repin(tabs) {
  return setPinned(tabs, true)
}

function setPinned(tabs, pinned) {
  return Promise.all(
    tabs
      .filter((tab) => tab.pinned)
      .map((tab) => browser.tabs.update(tab.id, { pinned }))
  )
}

async function focusTab(tabId) {
  const tab = await browser.tabs.update(tabId, { active: true })
  await browser.windows.update(tab.windowId, { focused: true })
}

// Splitting keeps each window's first tab and moves every other tab out
function tabsToSplit(windows) {
  return windows.flatMap((win) => win.tabs.slice(1))
}

// Which actions make sense right now; drives menu visibility and shortcuts
export async function availability() {
  const { current, windows } = await browserWindows()
  const active = current.tabs.find((tab) => tab.active)
  return {
    splitCurrentTabs: current.tabs.length > 1,
    splitAllTabs:
      windows.length > 1 && windows.some((win) => win.tabs.length > 1),
    moveLeft: active.index > 0,
    moveRight: active.index < current.tabs.length - 1,
    mergeWindows: windows.length > 1
  }
}

// Split right away, or ask first when it would open more windows than the threshold
async function requestSplit(scope) {
  const { current, windows } = await browserWindows()
  const count = tabsToSplit(scope === 'all' ? windows : [current]).length
  const { threshold } = await getSettings()
  if (count <= threshold) {
    return split(scope, current.id)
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

// scope is 'all' or 'current'; windowId is the window the split was started from
export async function split(scope, windowId) {
  const { windows } = await browserWindows()
  const origin = windows.find((win) => win.id === windowId)
  if (!origin) {
    return
  }
  const targets = scope === 'all' ? windows : [origin]
  const moving = tabsToSplit(targets)
  const activeTab = origin.tabs.find((tab) => tab.active)
  const { repinTabs } = await getSettings()

  await unpinBeforeMove(
    moving,
    targets.flatMap((win) => win.tabs),
    repinTabs
  )
  await Promise.all(
    moving.map((tab) => browser.windows.create({ tabId: tab.id }))
  )
  if (repinTabs) {
    await repin(moving)
  }
  await focusTab(activeTab.id)
}

// Move every tab into the window that already has the most tabs
async function merge() {
  const { current, windows } = await browserWindows()
  const target = windows.reduce((a, b) =>
    b.tabs.length > a.tabs.length ? b : a
  )
  const moving = windows
    .filter((win) => win !== target)
    .flatMap((win) => win.tabs)
  const activeTab = current.tabs.find((tab) => tab.active)
  const { repinTabs } = await getSettings()

  await unpinBeforeMove(
    moving,
    windows.flatMap((win) => win.tabs),
    repinTabs
  )
  await browser.tabs.move(
    moving.map((tab) => tab.id),
    { windowId: target.id, index: -1 }
  )
  if (repinTabs) {
    await repin(moving)
  }
  await focusTab(activeTab.id)
}

// 'left' moves the active tab and everything left of it; 'right' moves everything right of it
async function move(direction) {
  const { current } = await browserWindows()
  const active = current.tabs.find((tab) => tab.active)
  const moving = current.tabs.filter((tab) =>
    direction === 'left' ? tab.index <= active.index : tab.index > active.index
  )
  const { repinTabs } = await getSettings()

  await unpinBeforeMove(moving, moving, repinTabs)
  const [first, ...rest] = moving
  const win = await browser.windows.create({ tabId: first.id })
  if (rest.length > 0) {
    await browser.tabs.move(
      rest.map((tab) => tab.id),
      { windowId: win.id, index: -1 }
    )
  }
  if (repinTabs) {
    await repin(moving)
  }
  if (direction === 'left') {
    await focusTab(active.id)
  }
}

// Keys are the menu item IDs, which double as the command names in manifest.json
const ACTIONS = {
  splitCurrentTabs: () => requestSplit('current'),
  splitAllTabs: () => requestSplit('all'),
  moveLeft: () => move('left'),
  moveRight: () => move('right'),
  mergeWindows: merge
}

export async function runAction(id) {
  const available = await availability()
  if (available[id]) {
    await ACTIONS[id]()
  }
}
