import { getSettings, saveSettings } from '../background/settings.js'

const form = document.querySelector('#settings')

function show({ threshold, repinTabs }) {
  if (threshold !== undefined) {
    form.threshold.value = threshold
  }
  if (repinTabs !== undefined) {
    form.repinTabs.checked = repinTabs
  }
}

show(await getSettings())

// Stay in sync while open, e.g. when Repin tabs is toggled from the menu
browser.storage.onChanged.addListener((changes, area) => {
  if (area === 'local') {
    show({
      threshold: changes.threshold?.newValue,
      repinTabs: changes.repinTabs?.newValue
    })
  }
})

// Save each field as soon as it changes; the input's min/step/required reject bad thresholds
form.addEventListener('change', ({ target }) => {
  if (target.name === 'repinTabs') {
    saveSettings({ repinTabs: target.checked })
  }
  if (target.name === 'threshold' && target.checkValidity()) {
    saveSettings({ threshold: Number(target.value) })
  }
})
