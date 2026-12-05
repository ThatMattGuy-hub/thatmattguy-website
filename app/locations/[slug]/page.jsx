import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { services, site } from '@/lib/data'
import { locations } from '@/lib/content/locations'
import { industries } from '@/lib/content/industries'
import { pageMeta, faqJsonLd, breadcrumbJsonLd } from '@/lib/seo'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/anim/Reveal'
import TextReveal from '@/components/anim/TextReveal'
import Magnetic from '@/components/Magnetic'
import { Breadcrumb, CheckList, ContentSections, FaqSection, LinkList } from '@/components/sections'

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }))
}

export function generateMetadata({ params }) {
  const location = locations.find((l) => l.slug === params.slug)
  if (!location) return {}
  return pageMeta({
    title: `Web Design ${location.name}`,
    description: location.metaDescription,
    path: `/locations/${location.slug}`,
  })
}

export default function LocationPage({ params }) {
  const location = locations.find((l) => l.slug === params.slug)
  if (!location) notFound()

  const url = `${site.url}/locations/${location.slug}`
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `Web Design ${location.name}`,
      serviceType: 'Web design and development',
      description: location.metaDescription,
      url,
      provider: {
        '@type': 'ProfessionalService',
        '@id': `${site.url}/#business`,
        name: site.name,
        url: site.url,
      },
      areaServed: [location.name, ...location.nearby].map((name) => ({ '@type': 'Place', name })),
    },
    breadcrumbJsonLd([
      { name: 'Home', path: '' },
      { name: 'Areas', path: '/locations' },
      { name: location.name, path: `/locations/${location.slug}` },
    ]),
    faqJsonLd(location.faqs),
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHeader
        eyebrow={
          <Breadcrumb
            items={[
              { href: '/', label: 'Home' },
              { href: '/locations', label: 'Areas' },
            ]}
            current={location.name}
          />
        }
        title={`Web design in ${location.name}.`}
        intro={location.intro}
      />

      <ContentSections sections={location.sections} />

      {/* Who we work with */}
      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow mb-4">Who we work with</p>
            <TextReveal as="h2" className="heading-md text-char">
              {`Built for ${location.name} businesses.`}
            </TextReveal>
            <Reveal>
              <p className="mt-6 leading-relaxed text-muted">
                We work with businesses in {location.name} and nearby, including{' '}
                {location.nearby.slice(0, -1).join(', ')} and {location.nearby.slice(-1)} — in person or
                remotely.
              </p>
            </Reveal>
            <Magnetic className="mt-10 block">
              <Link href="/contact" className="btn-primary">
                Book a free consultation <ArrowRight size={18} />
              </Link>
            </Magnetic>
          </div>
          <CheckList items={location.businesses} />
        </div>
      </section>

      <LinkList
        className="border-t border-line bg-mist"
        eyebrow="Services"
        heading={`What we build for ${location.name} businesses.`}
        items={services.map((s) => ({ href: `/services/${s.slug}`, label: s.title, text: s.description }))}
      />

      <LinkList
        eyebrow="Industries"
        heading="Sectors we know well."
        items={location.industries
          .map((slug) => industries.find((i) => i.slug === slug))
          .map((i) => ({ href: `/industries/${i.slug}`, label: i.name, text: i.summary }))}
      />

      <FaqSection faqs={location.faqs} className="border-t border-line bg-mist" />

      {/* Other areas */}
      <section className="py-20 sm:py-28">
        <div className="container-site">
          <div className="mb-8 flex items-center justify-between">
            <p className="eyebrow">Other areas we cover</p>
            <Link href="/locations" className="link-underline text-sm text-muted">
              All areas
            </Link>
          </div>
          <ul className="flex flex-wrap gap-3">
            {locations
              .filter((l) => l.slug !== location.slug)
              .map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/locations/${l.slug}`}
                    className="inline-block rounded-full border border-line bg-white px-5 py-2.5 text-sm text-char transition-colors hover:border-accent hover:text-accent"
                  >
                    Web design {l.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </>
  )
}
