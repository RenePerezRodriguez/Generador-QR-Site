import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://generadorqr.site'
    const locales = ['es', 'en']
    const paths = ['', '/privacy', '/terms']

    const sitemap: MetadataRoute.Sitemap = []

    // Add root
    sitemap.push({
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1,
    })

    // Add localized paths
    locales.forEach(locale => {
        paths.forEach(path => {
            sitemap.push({
                url: `${baseUrl}/${locale}${path}`,
                lastModified: new Date(),
                changeFrequency: path === '' ? 'daily' : 'monthly',
                priority: path === '' ? 0.9 : 0.5,
            })
        })
    })

    return sitemap
}
