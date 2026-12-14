// Settings shared by the background and the options page
export const DEFAULT_SETTINGS = { threshold: 2, repinTabs: true }

// Missing keys fall back to their defaults
export function getSettings() {
  return browser.storage.local.get(DEFAULT_SETTINGS)
}

export function saveSettings(changes) {
  return browser.storage.local.set(changes)
}
