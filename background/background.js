import { runAction, split } from './actions.js'
import {
  createMenus,
  updateMenus,
  ROOT_ID,
  HELP_ID,
  SETTINGS_ID,
  REPIN_ID
} from './menu.js'
import { saveSettings } from './settings.js'

const HELP_URL =
  'https://github.com/mac641/tab-split-merger/blob/main/docs/docs.md'

// Event page: every listener is registered at the top level so Firefox can wake it
browser.runtime.onInstalled.addListener(() => {
  createMenus().catch(console.error)
})

browser.menus.onShown.addListener((info) => {
  if (info.menuIds.includes(ROOT_ID)) {
    updateMenus().catch(console.error)
  }
})

browser.menus.onClicked.addListener((info) => {
  handleMenuClick(info).catch(console.error)
})

browser.commands.onCommand.addListener((command) => {
  runAction(command).catch(console.error)
})

// Keep the menu checkbox in sync when the setting changes anywhere, e.g. on the settings page
browser.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && 'repinTabs' in changes) {
    browser.menus
      .update(REPIN_ID, { checked: changes.repinTabs.newValue })
      .catch(console.error)
  }
})

// Sent by pages/confirm.html once the user confirms a split
browser.runtime.onMessage.addListener((message) => {
  if (message?.type === 'split' && ['all', 'current'].includes(message.scope)) {
    split(message.scope, message.windowId).catch(console.error)
  }
})

async function handleMenuClick({ menuItemId, checked }) {
  switch (menuItemId) {
    case HELP_ID:
      return browser.tabs.create({ url: HELP_URL })
    case SETTINGS_ID:
      return browser.runtime.openOptionsPage()
    case REPIN_ID:
      return saveSettings({ repinTabs: checked })
    default:
      return runAction(menuItemId)
  }
}
