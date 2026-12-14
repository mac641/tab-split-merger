import { getSettings, saveSettings } from '../background/settings.js'

const form = document.querySelector('#settings')

async function show() {
  const { threshold, repinTabs } = await getSettings()
  form.threshold.value = threshold
  form.repinTabs.checked = repinTabs
}

show()

// Stay in sync while open, e.g. when Repin tabs is toggled from the menu
browser.storage.onChanged.addListener(show)

// Save each field as soon as it changes; the input's min/step/required reject bad thresholds
form.addEventListener('change', ({ target }) => {
  if (target.name === 'repinTabs') {
    saveSettings({ repinTabs: target.checked })
  }
  if (target.name === 'threshold' && target.checkValidity()) {
    saveSettings({ threshold: Number(target.value) })
  }
})
