// The published site reports its uncaught errors. The reporter loads after the page, so what breaks before that is kept.
if (location.hostname === 'tupic.com') {
  const missed = []
  const keep = (event) => missed.push(event.reason ?? event.error ?? event.message)
  addEventListener('error', keep)
  addEventListener('unhandledrejection', keep)
  import('./error-reporting.js')
    .then(({ startErrorReporting }) => {
      removeEventListener('error', keep)
      removeEventListener('unhandledrejection', keep)
      startErrorReporting(missed)
    })
    .catch(() => {})
}

// Tokens the site kept in the browser when it had its own sign-in.
for (const key of ['access_token', 'refresh_token', 'id_token']) localStorage.removeItem(key)

const media = window.matchMedia('(prefers-color-scheme: light)')
const applyTheme = () => {
  document.documentElement.dataset.theme = media.matches ? 'light' : 'dark'
}

applyTheme()
media.addEventListener('change', applyTheme)
