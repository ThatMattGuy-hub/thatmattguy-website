export const serviceDetails = {
  'web-design': {
    audience: [
      'Businesses launching their first website',
      'Businesses whose current site looks dated or is hard to use on a phone',
      'Brands that have outgrown a DIY website builder',
      'Anyone whose site gets visitors but few enquiries',
    ],
    sections: [
      {
        heading: 'Design that starts with your customers.',
        paras: [
          'Good web design is not decoration. Before anything is drawn, we work out who visits your site, what they are trying to do, and what you need them to do next. The layout, wording and visual style all follow from those answers.',
          'That is why every site is designed from scratch. A template is built to suit thousands of businesses reasonably well; a custom design is built to suit yours.',
        ],
      },
      {
        heading: 'Mobile-first, accessible, and built to last.',
        paras: [
          'Most visitors will see your site on a phone, so that is where the design starts. Layouts are then scaled up for tablets and desktops rather than squeezed down.',
          'Accessibility is part of the design rather than an afterthought: readable type, sufficient colour contrast and clear navigation, to WCAG AA standards. You also get a design system — consistent colours, type and components — so new pages can be added later without the site drifting out of shape.',
        ],
      },
    ],
    pricing: [
      'Design is included in every website package rather than charged separately. The Starter package is £595 for up to five pages, Business websites with fully custom design start from £995, and e-commerce or advanced builds from £1,895.',
      'All prices exclude VAT. You receive a fixed quote in your proposal, and payment plans are available on Business and E-Commerce packages.',
    ],
    faqs: [
      {
        q: 'How much does web design cost?',
        a: 'Starter websites are £595 for up to five pages. Business websites with custom design start from £995, and e-commerce or advanced builds from £1,895. All prices exclude VAT.',
      },
      {
        q: 'Do I need to provide the text and images?',
        a: 'You provide the content for your site — text, images and logos — and we design around it. If you are unsure what is needed, we will give you a clear list at the start.',
      },
      {
        q: 'How many rounds of changes do I get?',
        a: 'You review the design and can request revisions before anything is finalised. The number of revision rounds is set out in your project agreement, so there are no surprises.',
      },
      {
        q: 'Who owns the design once it is finished?',
        a: 'You do. On full payment you own the final deliverables created for your project, including the custom design and code.',
      },
    ],
    industries: ['tradespeople', 'restaurants-cafes', 'professional-services', 'accommodation'],
  },
  'web-development': {
    audience: [
      'Businesses that need a site built properly rather than assembled from plugins',
      'Sites that are slow, unreliable or difficult to update',
      'Companies with a design ready that needs building',
      'Teams that want a codebase they can maintain and extend',
    ],
    sections: [
      {
        heading: 'Performance is a feature.',
        paras: [
          'A slow website loses visitors before they have read a word, and speed is one of the signals search engines use when ranking pages. We build to performance budgets from the first day and target Lighthouse scores of 90 or above.',
          'Pages are server-rendered, so content is delivered as real HTML that both people and search engines can read immediately, rather than waiting for scripts to assemble it in the browser.',
        ],
      },
      {
        heading: 'Clean code you are not locked into.',
        paras: [
          'We use modern, widely adopted frameworks rather than obscure or proprietary tools, and write semantic, well-structured markup. That makes the site easier to maintain, easier to extend, and easier for another developer to pick up if you ever need them to.',
          'Every build includes analytics and monitoring, security best practices, and documentation and handover training, so you understand what you have and how to look after it.',
        ],
      },
    ],
    pricing: [
      'Development is part of every website package: £595 for a Starter site, from £995 for a Business website, and from £1,895 for e-commerce and advanced builds.',
      'Projects that fall outside those packages are quoted individually. All prices exclude VAT, and custom quotes are valid for 30 days.',
    ],
    faqs: [
      {
        q: 'Can you take over or rebuild an existing website?',
        a: 'Yes. We review what is there, keep what works and rebuild what does not. Often a rebuild on a modern framework is more cost-effective than patching an ageing site.',
      },
      {
        q: 'Will my site be set up for search engines?',
        a: 'Yes. SEO-friendly structure is included in every project: semantic markup, clean URLs, page titles and descriptions, and fast load times.',
      },
      {
        q: 'What support do I get after launch?',
        a: 'Every project includes a support period — one month on Starter, three months on Business and six months on E-Commerce — covering bug fixes, technical support and minor content updates. Ongoing maintenance can be arranged after that.',
      },
      {
        q: 'Do I own the code?',
        a: 'Yes. On full payment you own the custom code written for your project. Third-party frameworks and libraries remain under their own licences, which you are licensed to use.',
      },
    ],
    industries: ['professional-services', 'tradespeople', 'retail', 'accommodation'],
  },
  'e-commerce': {
    audience: [
      'Independent shops that want to sell online as well as in person',
      'Makers and producers selling direct to customers',
      'Existing stores that are slow or awkward to manage',
      'Businesses moving off a marketplace onto their own store',
    ],
    sections: [
      {
        heading: 'A store built around the checkout.',
        paras: [
          'Most abandoned baskets come down to friction: slow pages, unclear delivery costs, or a checkout that asks for too much. We design the store around a short, clear path from product to payment.',
          'Payments run through Stripe and PayPal as standard, so card details are handled by PCI-compliant providers rather than stored on your site.',
        ],
      },
      {
        heading: 'Simple to run day to day.',
        paras: [
          'A store is only useful if you can manage it. You get an admin dashboard for products, orders and stock, plus training, so adding a product or processing an order does not need a developer.',
          'Customer accounts and order tracking reduce the number of “where is my order” emails, sales analytics show what is selling, and email marketing integration helps bring customers back.',
        ],
      },
    ],
    pricing: [
      'E-commerce builds start from £1,895 excluding VAT. That includes e-commerce functionality, payment gateway integration, product management, customer accounts, six months of support and training.',
      'Payment is split into three stages: 33% deposit, 33% at the midpoint and 34% on completion. The final price depends on the size of your catalogue and any custom features, and is fixed in your proposal.',
    ],
    faqs: [
      {
        q: 'How much does an online store cost?',
        a: 'E-commerce builds start from £1,895 excluding VAT. You get a fixed quote based on your catalogue and requirements before work begins.',
      },
      {
        q: 'How is payment for the project structured?',
        a: 'In three stages: a 33% deposit, 33% at the midpoint of the project and 34% on completion.',
      },
      {
        q: 'Can the store integrate with my email marketing?',
        a: 'Yes. Email marketing integration is included, so customers can be added to your mailing list and sent offers and updates.',
      },
      {
        q: 'What support is included after launch?',
        a: 'E-commerce projects include six months of support covering bug fixes, technical support and minor updates, along with training on managing the store.',
      },
    ],
    industries: ['retail', 'restaurants-cafes'],
  },
  automation: {
    audience: [
      'Owners spending evenings on admin',
      'Teams re-typing the same information into several systems',
      'Businesses missing enquiries that arrive out of hours',
      'Companies that want to grow without adding admin staff',
    ],
    sections: [
      {
        heading: 'Start with the task you repeat most.',
        paras: [
          'Automation works best when it is specific. We start by looking at where your time actually goes — answering the same questions, sending the same emails, copying details between systems — and automate the tasks that will save the most time first.',
          'Typical examples include enquiry handling, appointment booking, invoicing, follow-ups, review requests, data entry and reporting.',
        ],
      },
      {
        heading: 'AI where it helps, simple rules where they do not.',
        paras: [
          'Not everything needs artificial intelligence. Many of the most valuable automations are simple, reliable rules that connect the tools you already use, such as your CRM, email and calendar.',
          'Where AI does add value — a chatbot trained on your business that answers enquiries around the clock, or drafting routine content — we build it in with clear limits, so it supports your team rather than surprising your customers.',
        ],
      },
    ],
    pricing: [
      'Automation is quoted individually, because the cost depends on which tasks are automated and which systems need to connect. After a free consultation you receive a proposal with a fixed scope, timeline and price.',
      'Most businesses start with one or two high-value automations and add more once those are proven.',
    ],
    faqs: [
      {
        q: 'How much does automation cost?',
        a: 'It is quoted individually after a free consultation, based on what is being automated. The payment schedule is agreed in your proposal.',
      },
      {
        q: 'Will it work with the software we already use?',
        a: 'Usually, yes. We build integrations with CRMs, email, calendars and other systems so information moves between them without re-typing.',
      },
      {
        q: 'Do we need to replace our existing systems?',
        a: 'No. The aim is to connect and automate what you already have, not to replace it. New tools are only suggested where there is a clear gap.',
      },
      {
        q: 'What happens after it is set up?',
        a: 'Ongoing optimisation and support are part of the service. Automations are monitored and adjusted as your business and processes change.',
      },
    ],
    industries: ['tradespeople', 'salons-beauty', 'professional-services', 'accommodation'],
  },
  'web-applications': {
    audience: [
      'Businesses running key processes on spreadsheets',
      'Teams whose off-the-shelf software does not fit how they work',
      'Companies that need a customer portal or booking system',
      'Start-ups building a new product',
    ],
    sections: [
      {
        heading: 'Software shaped around your process.',
        paras: [
          'Off-the-shelf software makes you work its way. A custom web application is built around how your business already operates, whether that is taking bookings, managing customers, tracking jobs or reporting on performance.',
          'Because it runs in a web browser, there is nothing to install. Your team and your customers can use it securely from any device.',
        ],
      },
      {
        heading: 'Scoped properly, built in stages.',
        paras: [
          'Every application starts with a clear specification: who uses it, what they need to do, and what it must connect to. That is what allows a fixed proposal rather than an open-ended estimate.',
          'Applications are then built in stages, with working previews at agreed milestones, so you can see progress and give feedback before the next stage begins. Each one is architected to scale as users, data and features grow.',
        ],
      },
    ],
    pricing: [
      'Web applications are quoted individually, because every one is different. Following a free consultation you receive a detailed proposal covering scope, timeline, deliverables and price.',
      'As a guide to timescales, a simple booking system typically takes three to four weeks, and a full customer portal two to three months.',
    ],
    faqs: [
      {
        q: 'How much does a web application cost?',
        a: 'Every application is quoted individually after a free consultation. Your proposal sets out the scope, timeline, price and payment schedule before any work begins.',
      },
      {
        q: 'Can it connect to our existing systems?',
        a: 'Yes. Third-party API integrations are a standard part of our application work, so the application can share data with the tools you already use.',
      },
      {
        q: 'Who owns the application?',
        a: 'You do. On full payment you own the deliverables created for your project, including the custom code.',
      },
      {
        q: 'Will we see progress during the build?',
        a: 'Yes. You get regular updates and working previews at agreed milestones, with the opportunity to give feedback at each one.',
      },
    ],
    industries: ['salons-beauty', 'accommodation', 'professional-services', 'restaurants-cafes'],
  },
}
