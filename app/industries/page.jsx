import { industries } from '@/lib/content/industries'
import { pageMeta, breadcrumbJsonLd } from '@/lib/seo'
import PageHeader from '@/components/PageHeader'
import { Breadcrumb, LinkList } from '@/components/sections'

export const metadata = pageMeta({
  title: 'Websites by Industry',
  description:
    'Websites built around how your industry works — for tradespeople, restaurants and cafés, independent shops, salons, professional firms, hotels and holiday lets.',
  path: '/industries',
})

export default function IndustriesPage() {
  const jsonLd = breadcrumbJsonLd([
    { name: 'Home', path: '' },
    { name: 'Industries', path: '/industries' },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHeader
        eyebrow={<Breadcrumb items={[{ href: '/', label: 'Home' }]} current="Industries" />}
        title="Websites built around how your business works."
        intro="A restaurant, a roofer and a solicitor need very different things from a website. These are the sectors we build for most, and what each one needs to get right."
      />

      <LinkList
        eyebrow="Industries"
        heading="Find your sector."
        items={industries.map((i) => ({
          href: `/industries/${i.slug}`,
          label: i.name,
          text: i.summary,
        }))}
      />

      <section className="border-t border-line bg-mist py-20 sm:py-28">
        <div className="container-site max-w-3xl">
          <h2 className="heading-md text-char">In a different line of work?</h2>
          <p className="mt-6 leading-relaxed text-muted">
            The approach is the same whatever the sector: understand how your customers find and choose you,
            then build the site around that. If your industry is not listed, we would still like to hear
            about your business.
          </p>
        </div>
      </section>
    </>
  )
}
