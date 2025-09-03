import fs from 'fs'
import path from 'path'
import { SitemapStream } from 'sitemap'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const { default: staticRoutes } = await import('../src/router/flat-routes.js')

;async () => {
  const hostname = 'https://easy4pro.at'
  const sitemap = new SitemapStream({ hostname })

  const sitemapPath = path.resolve(__dirname, '../dist/spa/sitemap.xml')
  const writeStream = fs.createWriteStream(sitemapPath)
  sitemap.pipe(writeStream)

  // Add static routes
  staticRoutes.forEach((url) => {
    sitemap.write({
      url,
      changefreq: 'weekly',
      priority: url === '/' ? 1.0 : 0.8,
    })
  })
}
