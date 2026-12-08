import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'
import { privacyPolicyHtml } from './src/content/privacy-policy.js'
import { termsOfServiceHtml } from './src/content/terms-of-service.js'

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

export default defineConfig({
  plugins: [tailwindcss(), legalPagesPlugin()],
  root: 'src',
  envDir: resolve(__dirname),
  build: {
    outDir: resolve(__dirname, 'docs'),
    emptyOutDir: true,
    target: 'esnext',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html'),
        terms: resolve(__dirname, 'src/terms/index.html'),
        privacy: resolve(__dirname, 'src/privacy/index.html'),
      },
    },
  },
})
