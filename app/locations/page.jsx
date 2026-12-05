import { locations } from '@/lib/content/locations'
import { pageMeta, breadcrumbJsonLd } from '@/lib/seo'
import PageHeader from '@/components/PageHeader'
import { Breadcrumb, LinkList } from '@/components/sections'

export const metadata = pageMeta({
  title: 'Web Design Across Lancashire & the North West',
  description:
    'ThatMattGuy is a Ribble Valley web design studio serving Clitheroe, Blackburn, Preston, Burnley, Lancaster, Blackpool and the wider North West.',
  path: '/locations',
})

export default function LocationsPage() {
  const jsonLd = breadcrumbJsonLd([
    { name: 'Home', path: '' },
    { name: 'Areas', path: '/locations' },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHeader
        eyebrow={<Breadcrumb items={[{ href: '/', label: 'Home' }]} current="Areas" />}
        title="Based in the Ribble Valley. Working across Lancashire."
        intro="We work with businesses throughout Lancashire and the North West — in person where it helps, remotely where it is easier. These are the towns and cities we work in most."
      />

      <LinkList
        eyebrow="Areas we cover"
        heading="Find web design near you."
        items={locations.map((l) => ({
          href: `/locations/${l.slug}`,
          label: `Web design ${l.name}`,
          text: l.summary,
        }))}
      />

      <section className="border-t border-line bg-mist py-20 sm:py-28">
        <div className="container-site max-w-3xl">
          <h2 className="heading-md text-char">Not on the list?</h2>
          <p className="mt-6 leading-relaxed text-muted">
            These pages cover the places we work in most often, but we are not limited to them. We work with
            businesses anywhere in the North West, and remotely across the UK. If you are nearby and
            wondering whether we cover your area, the answer is almost certainly yes.
          </p>
        </div>
      </section>
    </>
  )
}
