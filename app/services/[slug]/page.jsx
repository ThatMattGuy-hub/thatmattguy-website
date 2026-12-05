import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { services, site, processSteps } from '@/lib/data'
import { serviceDetails } from '@/lib/content/services'
import { industries } from '@/lib/content/industries'
import { locations } from '@/lib/content/locations'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/anim/Reveal'
import TextReveal from '@/components/anim/TextReveal'
import Magnetic from '@/components/Magnetic'
import { Breadcrumb, CheckList, ContentSections, FaqSection, LinkList } from '@/components/sections'
import { pageMeta, faqJsonLd, breadcrumbJsonLd } from '@/lib/seo'

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }) {
  const service = services.find((s) => s.slug === params.slug)
  if (!service) return {}
  return pageMeta({
    title: `${service.title} — Ribble Valley & North West`,
    description: `${service.description} Ribble Valley & North West UK.`,
    path: `/services/${service.slug}`,
  })
}

export default function ServicePage({ params }) {
  const service = services.find((s) => s.slug === params.slug)
  if (!service) notFound()

  const details = serviceDetails[service.slug]
  const faqs = [...service.faqs, ...details.faqs]
  const others = services.filter((s) => s.slug !== service.slug)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.description,
      url: `${site.url}/services/${service.slug}`,
      provider: {
        '@type': 'ProfessionalService',
        '@id': `${site.url}/#business`,
        name: site.name,
        url: site.url,
      },
      areaServed: ['Ribble Valley', 'Lancashire', 'North West England'],
    },
    breadcrumbJsonLd([
      { name: 'Home', path: '' },
      { name: 'Services', path: '/services' },
      { name: service.title, path: `/services/${service.slug}` },
    ]),
    faqJsonLd(faqs),
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        eyebrow={
          <Breadcrumb
            items={[
              { href: '/', label: 'Home' },
              { href: '/services', label: 'Services' },
            ]}
            current={service.index}
          />
        }
        title={service.title}
        intro={service.long}
      />

      {/* Deliverables */}
      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow mb-4">What you get</p>
            <TextReveal as="h2" className="heading-md text-char">
              Deliverables, not promises.
            </TextReveal>
            <Reveal>
              <p className="mt-6 leading-relaxed text-muted">{service.description}</p>
            </Reveal>
            <Magnetic className="mt-10 block">
              <Link href="/contact" className="btn-primary">
                Discuss your project <ArrowRight size={18} />
              </Link>
            </Magnetic>
          </div>

          <CheckList items={service.deliverables} />
        </div>
      </section>

      <div className="border-t border-line">
        <ContentSections sections={details.sections} />
      </div>

      {/* Who it's for */}
      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow mb-4">Who it&apos;s for</p>
            <TextReveal as="h2" className="heading-md text-char">
              A good fit if this sounds familiar.
            </TextReveal>
          </div>
          <CheckList items={details.audience} />
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-line bg-mist py-20 sm:py-28">
        <div className="container-site">
          <p className="eyebrow mb-4">Process</p>
          <TextReveal as="h2" className="heading-md max-w-2xl text-char">
            From first chat to launch day.
          </TextReveal>
          <Reveal as="ol" stagger={0.1} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step) => (
              <li key={step.step} className="card-soft !p-6">
                <span className="font-mono text-sm text-accent">{step.step}</span>
                <h3 className="mt-4 font-display text-base font-bold text-char">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <div>
            <p className="eyebrow mb-4">Pricing</p>
            <TextReveal as="h2" className="heading-md text-char">
              What it costs.
            </TextReveal>
          </div>
          <div className="space-y-6">
            {details.pricing.map((para) => (
              <Reveal key={para}>
                <p className="leading-relaxed text-muted">{para}</p>
              </Reveal>
            ))}
            <Link href="/services" className="link-underline text-sm text-char">
              See all packages and pricing
            </Link>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} className="border-t border-line bg-mist" />

      <LinkList
        eyebrow="Industries"
        heading={`${service.title} for your sector.`}
        items={details.industries
          .map((slug) => industries.find((i) => i.slug === slug))
          .map((i) => ({ href: `/industries/${i.slug}`, label: i.name, text: i.summary }))}
      />

      {/* Areas */}
      <section className="border-t border-line bg-mist py-20 sm:py-28">
        <div className="container-site">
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
      </section>

      {/* Other services */}
      <section className="py-20 sm:py-28">
        <div className="container-site">
          <div className="mb-10 flex items-center justify-between">
            <p className="eyebrow">More services</p>
            <Link href="/services" className="link-underline text-sm text-muted">
              <ArrowLeft size={14} className="mr-1 inline" /> All services
            </Link>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/services/${other.slug}`}
                  className="group flex items-center justify-between py-6"
                >
                  <span className="font-display text-2xl font-bold tracking-tight text-muted transition-colors group-hover:text-accent">
                    <span className="mr-4 font-mono text-sm text-faint">{other.index}</span>
                    {other.title}
                  </span>
                  <ArrowRight size={20} className="text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
