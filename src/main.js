// Tokens the site kept in the browser when it had its own sign-in.
for (const key of ['access_token', 'refresh_token', 'id_token']) localStorage.removeItem(key)

const media = window.matchMedia('(prefers-color-scheme: light)')
const applyTheme = () => {
  document.documentElement.dataset.theme = media.matches ? 'light' : 'dark'
}

applyTheme()
media.addEventListener('change', applyTheme)
