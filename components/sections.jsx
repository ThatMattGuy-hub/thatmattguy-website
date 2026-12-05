import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import Reveal from '@/components/anim/Reveal'
import TextReveal from '@/components/anim/TextReveal'

export function Breadcrumb({ items, current }) {
  return (
    <>
      {items.map((item) => (
        <span key={item.href}>
          <Link href={item.href} className="transition-colors hover:text-char">
            {item.label}
          </Link>
          {' / '}
        </span>
      ))}
      {current}
    </>
  )
}

export function ContentSections({ sections }) {
  return sections.map((section, i) => (
    <section key={section.heading} className={`py-20 sm:py-28 ${i % 2 ? 'border-y border-line bg-mist' : ''}`}>
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <TextReveal as="h2" className="heading-md text-char">
          {section.heading}
        </TextReveal>
        <div className="space-y-6">
          {section.paras.map((para) => (
            <Reveal key={para}>
              <p className="leading-relaxed text-muted">{para}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  ))
}

export function CheckList({ items, className = '' }) {
  return (
    <Reveal
      as="ul"
      stagger={0.07}
      className={`space-y-px overflow-hidden rounded-2xl border border-line bg-line ${className}`}
    >
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 bg-snow p-5">
          <Check size={18} className="mt-0.5 shrink-0 text-accent" />
          <span className="text-muted">{item}</span>
        </li>
      ))}
    </Reveal>
  )
}

export function FaqSection({ faqs, heading = 'Questions, answered straight.', className = '' }) {
  return (
    <section className={`py-20 sm:py-28 ${className}`}>
      <div className="container-site">
        <p className="eyebrow mb-4">FAQs</p>
        <TextReveal as="h2" className="heading-md max-w-xl text-char">
          {heading}
        </TextReveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {faqs.map((faq) => (
            <Reveal key={faq.q}>
              <div className="card-soft h-full">
                <h3 className="font-display text-lg font-bold text-char">{faq.q}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{faq.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function LinkList({ eyebrow, heading, items, className = '' }) {
  return (
    <section className={`py-20 sm:py-28 ${className}`}>
      <div className="container-site">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="heading-md max-w-2xl text-char">{heading}</h2>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="group flex items-center justify-between gap-6 py-6">
                <span>
                  <span className="block font-display text-2xl font-bold tracking-tight text-char transition-colors group-hover:text-accent">
                    {item.label}
                  </span>
                  {item.text && <span className="mt-1 block text-sm text-muted">{item.text}</span>}
                </span>
                <ArrowRight
                  size={20}
                  className="shrink-0 text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
