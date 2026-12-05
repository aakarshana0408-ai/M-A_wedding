import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { wedding } from './src/config/wedding.js'

function invitationMetadata() {
  return {
    name: 'invitation-social-metadata',
    transformIndexHtml(html) {
      const escape = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
      const title = escape(`${wedding.couple.groom} & ${wedding.couple.bride} | Wedding Invitation · ${wedding.dateNumeric}`)
      const description = escape(`${wedding.messages.invitation} ${wedding.dateLabel} · ${wedding.venue.name}, ${wedding.venue.locality}.`)
      html = html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
        .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*("\s*\/?>)/g, `$1${title}$2`)
        .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*("\s*\/?>)/g, `$1${description}$2`)
      const configured = wedding.site.url || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
      if (!configured) return html
      const base = new URL(/^[a-z][a-z\d+.-]*:/i.test(configured) ? configured : `https://${configured}`)
      if (!['https:', 'http:'].includes(base.protocol)) throw new Error('Wedding site URL must use HTTP or HTTPS')
      const url = base.href.replace(/\/$/, '')
      const image = escape(new URL(wedding.assets.preview, base).href)
      return html.replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*("\s*\/?>)/g, `$1${image}$2`)
        .replace('</head>', `  <link rel="canonical" href="${escape(url)}" />\n    <meta property="og:url" content="${escape(url)}" />\n  </head>`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), invitationMetadata()],
  build: { target: 'es2020' },
})
