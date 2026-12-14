// Opened by background/actions.js with ?scope=…&windowId=…&count=…
const params = new URLSearchParams(location.search)

// Theme colors are '#rrggbb'-style strings or [r, g, b] arrays
function cssColor(value) {
  return Array.isArray(value) ? `rgb(${value.join(' ')})` : value
}

// Use the active theme's colors when Firefox exposes them (theme add-ons and the
// built-in Light and Dark themes). The System theme exposes none and keeps the CSS defaults.
async function applyTheme(windowId) {
  const { colors } = await browser.theme.getCurrent(windowId)
  if (!colors) {
    return
  }
  // Background and text come from the same surface, so they always contrast
  const [background, text] =
    [
      [colors.popup, colors.popup_text],
      [colors.toolbar, colors.toolbar_text ?? colors.bookmark_text],
      [colors.frame, colors.tab_background_text]
    ].find(([bg, fg]) => bg && fg) ?? []
  const base = { '--background': background, '--text': text }
  // Only take the highlight pair together, so the button text stays readable
  if (colors.popup_highlight && colors.popup_highlight_text) {
    base['--accent'] = colors.popup_highlight
    base['--accent-text'] = colors.popup_highlight_text
  }
  for (const [name, value] of Object.entries(base)) {
    if (value) {
      document.documentElement.style.setProperty(name, cssColor(value))
    }
  }
}

applyTheme(Number(params.get('windowId')))
  .catch(console.error)
  .finally(() => document.documentElement.classList.remove('loading'))

document.querySelector('#title').textContent =
  `Open ${params.get('count')} new windows?`

document.querySelector('#confirm').addEventListener('submit', async (event) => {
  event.preventDefault()
  await browser.runtime.sendMessage({
    type: 'split',
    scope: params.get('scope'),
    windowId: Number(params.get('windowId'))
  })
  window.close()
})

document
  .querySelector('#cancel')
  .addEventListener('click', () => window.close())

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    window.close()
  }
})
