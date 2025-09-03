const staticRoutes = [
  '/',
  '/ecomon',
  '/fiesda',
  '/imprint',
  '/privacy-policy',
  '/use-cases',
  '/contact',
  '/en',
  '/ecomon/en',
  '/fiesda/en',
  '/imprint/en',
  '/privacy-policy/en',
  '/use-cases/en',
  '/contact/en',
  '/partner-statements',
  '/partner-statements/en',
]

function generateSitemapXML(urls) {
  const hostname = 'https://easy4pro.at'

  const urlEntries = urls
    .map((urlData) => {
      const { url, changefreq = 'weekly', priority = 0.8, lastmod } = urlData
      const lastmodTag = lastmod
        ? `<lastmod>${new Date(lastmod).toISOString().split('T')[0]}</lastmod>`
        : ''

      return `  <url>
    <loc>${hostname}${url}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${lastmodTag}
  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET'])
    return res.status(405).end(`Method ${req.method} Not Allowed`)
  }

  try {
    // Generate URLs array
    const urls = []

    // Add static routes
    staticRoutes.forEach((url) => {
      urls.push({
        url,
        changefreq: 'weekly',
        priority: url === '/' ? 1.0 : 0.8,
      })
    })

    // Generate sitemap XML
    const sitemapXML = generateSitemapXML(urls)

    // Set headers
    res.setHeader('Content-Type', 'application/xml')
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=172800')

    // Send response
    res.status(200).send(sitemapXML)
  } catch (error) {
    console.error('Error generating sitemap:', error)
    res.status(500).json({ error: 'Failed to generate sitemap' })
  }
}
