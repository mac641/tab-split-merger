import { availability } from './actions.js'
import { getSettings } from './settings.js'

export const ROOT_ID = 'tabSplitMerger'
export const HELP_ID = 'help'
export const SETTINGS_ID = 'settings'
export const REPIN_ID = 'configRepinTabs'

// Action items start hidden; updateMenus shows the ones that apply
const ACTION_ITEMS = [
  { id: 'splitCurrentTabs', title: 'Split tabs in current window' },
  { id: 'splitAllTabs', title: 'Split tabs in all windows' },
  { id: 'moveLeft', title: 'Move all tabs located on the left' },
  { id: 'moveRight', title: 'Move all tabs located on the right' },
  { id: 'mergeWindows', title: 'Merge windows' }
]

// Firefox keeps these items across restarts, so this runs on install and update only
export async function createMenus() {
  await browser.menus.removeAll()
  const { repinTabs } = await getSettings()
  const items = [
    { id: ROOT_ID, title: 'Tab Split Merger' },
    { id: HELP_ID, title: 'Help', parentId: ROOT_ID },
    { id: 'separator-1', type: 'separator', parentId: ROOT_ID },
    { id: SETTINGS_ID, title: 'Settings…', parentId: ROOT_ID },
    {
      id: REPIN_ID,
      type: 'checkbox',
      title: 'Repin tabs',
      checked: repinTabs,
      parentId: ROOT_ID
    },
    { id: 'separator-2', type: 'separator', parentId: ROOT_ID },
    ...ACTION_ITEMS.map((item) => ({
      ...item,
      parentId: ROOT_ID,
      visible: false
    }))
  ]
  for (const item of items) {
    browser.menus.create({ contexts: ['all', 'tab'], ...item })
  }
}

// Runs only while the menu is opening, so nothing is computed between uses
export async function updateMenus() {
  const available = await availability()
  await Promise.all(
    Object.entries(available).map(([id, visible]) =>
      browser.menus.update(id, { visible })
    )
  )
  await browser.menus.refresh()
}
