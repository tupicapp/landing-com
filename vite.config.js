import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'fs'
import { resolve } from 'path'
import { privacyPolicyHtml } from './src/content/privacy-policy.js'
import { termsOfServiceHtml } from './src/content/terms-of-service.js'
import { serviceMark } from './src/content/service-marks.js'

// Legal pages are written into the HTML at build time: reviewers' crawlers (Google, Meta, TikTok) read the HTML as
// served and do not run scripts, so a policy inserted in the browser reads to them as an empty page.
const legalPages = {
  'privacy/index.html': { html: privacyPolicyHtml, anchorPrefix: 'privacy-section-' },
  'terms/index.html': { html: termsOfServiceHtml, anchorPrefix: 'section-' },
}

// Each h2 gets its own id, or a numbered one, and a link in the section list.
function renderLegal({ html, anchorPrefix }) {
  const links = []
  const content = html.replace(/<h2(?: id="([^"]+)")?>(.*?)<\/h2>/g, (_, id, title) => {
    const anchor = id || `${anchorPrefix}${links.length + 1}`
    links.push(`<a href="#${anchor}">${title}</a>`)
    return `<h2 id="${anchor}">${title}</h2>`
  })
  return { content, sections: links.join('') }
}

function legalPagesPlugin() {
  return {
    name: 'legal-pages',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const page = Object.entries(legalPages).find(([path]) => ctx.filename.endsWith(path))
        if (!page) return html
        const { content, sections } = renderLegal(page[1])
        return html.replace('<!--legal:content-->', content).replace('<!--legal:sections-->', sections)
      },
    },
  }
}

// The header and footer every page shares, and the service marks. The link to the page itself gets aria-current, which the header styles.
function sitePartialsPlugin() {
  const partial = (name) => readFileSync(resolve(__dirname, `src/partials/${name}.html`), 'utf8').trim()
  return {
    name: 'site-partials',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const path = ctx.path.replace(/index\.html$/, '')
        const header = partial('header').replace(
          `<a href="${path}">`,
          `<a href="${path}" aria-current="page">`,
        )
        return html
          .replace('<!--site:header-->', header)
          .replace('<!--site:footer-->', partial('footer'))
          .replace(/<!--mark:(\w+)-->/g, (_, name) => serviceMark(name))
      },
    },
  }
}

export default defineConfig({
  plugins: [tailwindcss(), legalPagesPlugin(), sitePartialsPlugin()],
  root: 'src',
  envDir: resolve(__dirname),
  build: {
    outDir: resolve(__dirname, 'docs'),
    emptyOutDir: true,
    target: 'esnext',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html'),
        products: resolve(__dirname, 'src/products/index.html'),
        about: resolve(__dirname, 'src/about/index.html'),
        contact: resolve(__dirname, 'src/contact/index.html'),
        terms: resolve(__dirname, 'src/terms/index.html'),
        privacy: resolve(__dirname, 'src/privacy/index.html'),
      },
    },
  },
})
