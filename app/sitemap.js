import { site, services } from '@/lib/data'
import { locations } from '@/lib/content/locations'
import { industries } from '@/lib/content/industries'

export default function sitemap() {
  const staticRoutes = ['', '/services', '/industries', '/locations', '/about', '/contact', '/privacy', '/terms'].map(
    (route) => ({
      url: `${site.url}${route}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: route === '' ? 1 : 0.8,
    })
  )

  const serviceRoutes = services.map((s) => ({
    url: `${site.url}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const landingRoutes = [
    ...industries.map((i) => `/industries/${i.slug}`),
    ...locations.map((l) => `/locations/${l.slug}`),
  ].map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticRoutes, ...serviceRoutes, ...landingRoutes]
}
