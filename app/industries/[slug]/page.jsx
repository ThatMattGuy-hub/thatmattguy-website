import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { services, site } from '@/lib/data'
import { industries } from '@/lib/content/industries'
import { locations } from '@/lib/content/locations'
import { pageMeta, faqJsonLd, breadcrumbJsonLd } from '@/lib/seo'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/anim/Reveal'
import TextReveal from '@/components/anim/TextReveal'
import Magnetic from '@/components/Magnetic'
import { Breadcrumb, ContentSections, FaqSection, LinkList } from '@/components/sections'

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }))
}

export function generateMetadata({ params }) {
  const industry = industries.find((i) => i.slug === params.slug)
  if (!industry) return {}
  return pageMeta({
    title: industry.metaTitle,
    description: industry.metaDescription,
    path: `/industries/${industry.slug}`,
  })
}

export default function IndustryPage({ params }) {
  const industry = industries.find((i) => i.slug === params.slug)
  if (!industry) notFound()

  const url = `${site.url}/industries/${industry.slug}`
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: industry.metaTitle,
      serviceType: 'Web design and development',
      description: industry.metaDescription,
      url,
      provider: {
        '@type': 'ProfessionalService',
        '@id': `${site.url}/#business`,
        name: site.name,
        url: site.url,
      },
      audience: { '@type': 'BusinessAudience', name: industry.summary },
      areaServed: ['Ribble Valley', 'Lancashire', 'North West England'],
    },
    breadcrumbJsonLd([
      { name: 'Home', path: '' },
      { name: 'Industries', path: '/industries' },
      { name: industry.name, path: `/industries/${industry.slug}` },
    ]),
    faqJsonLd(industry.faqs),
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHeader
        eyebrow={
          <Breadcrumb
            items={[
              { href: '/', label: 'Home' },
              { href: '/industries', label: 'Industries' },
            ]}
            current={industry.name}
          />
        }
        title={industry.title}
        intro={industry.intro}
      />

      <ContentSections sections={industry.sections} />

      {/* Features */}
      <section className="py-20 sm:py-28">
        <div className="container-site">
          <p className="eyebrow mb-4">What your site needs</p>
          <TextReveal as="h2" className="heading-md max-w-2xl text-char">
            Built in from the start.
          </TextReveal>
          <Reveal
            stagger={0.06}
            className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
          >
            {industry.features.map((feature) => (
              <div key={feature.title} className="bg-snow p-8">
                <h3 className="font-display text-lg font-bold text-char">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{feature.text}</p>
              </div>
            ))}
          </Reveal>
          <Magnetic className="mt-12 inline-block">
            <Link href="/contact" className="btn-primary">
              Book a free consultation <ArrowRight size={18} />
            </Link>
          </Magnetic>
        </div>
      </section>

      <LinkList
        className="border-t border-line bg-mist"
        eyebrow="Services"
        heading="The services behind it."
        items={industry.services
          .map((slug) => services.find((s) => s.slug === slug))
          .map((s) => ({ href: `/services/${s.slug}`, label: s.title, text: s.description }))}
      />

      <FaqSection faqs={industry.faqs} />

      {/* Areas + other industries */}
      <section className="border-t border-line bg-mist py-20 sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6">Where we work</p>
            <ul className="flex flex-wrap gap-3">
              {locations.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/locations/${l.slug}`}
                    className="inline-block rounded-full border border-line bg-white px-5 py-2.5 text-sm text-char transition-colors hover:border-accent hover:text-accent"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-6">Other industries</p>
            <ul className="flex flex-wrap gap-3">
              {industries
                .filter((i) => i.slug !== industry.slug)
                .map((i) => (
                  <li key={i.slug}>
                    <Link
                      href={`/industries/${i.slug}`}
                      className="inline-block rounded-full border border-line bg-white px-5 py-2.5 text-sm text-char transition-colors hover:border-accent hover:text-accent"
                    >
                      {i.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
