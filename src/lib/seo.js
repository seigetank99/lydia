import {
  industryProfileBySlug,
  practiceAreaBySlug,
  resourceBySlug,
  sectorBySlug,
  serviceAreaBySlug,
  serviceBySlug,
  siteConfig,
  taxResourceBySlug,
  toolBySlug,
  usExpansionBySlug,
} from '../components/site-core.jsx'

export { siteConfig }

export function normalizeRoute(route) {
  if (!route) return '/'
  if (!route.startsWith('/')) route = `/${route}`
  if (route !== '/' && route.endsWith('/')) route = route.slice(0, -1)
  return route
}

export function getPageMeta(path) {
  const cleanPath = normalizeRoute(path)

  const defaultMeta = {
    title: 'lydia.partners - Kingdom Driven Finance, Accounting, Tax',
    description:
      'Lydia provides accounting, tax, advisory, payroll, systems support, and business services for values-driven small businesses, families, and founders.',
  }

  const exact = {
    '/404': {
      title: 'Page Not Found | lydia.partners',
      description:
        'The page you requested could not be found. Return to lydia.partners to explore accounting, tax, advisory, payroll, and systems support.',
    },
    '/careers': {
      title: 'Careers | lydia.partners',
      description:
        'Explore future opportunities with lydia.partners across accounting, tax, payroll, advisory, operations, and systems support.',
    },
    '/case-studies': {
      title: 'Client Scenarios | lydia.partners',
      description:
        'Review practical examples of how lydia.partners helps businesses clean up books, improve payroll and AP workflows, understand cash flow, and prepare for U.S. expansion.',
    },
    '/faq': {
      title: 'FAQ | lydia.partners',
      description:
        'Answers to common questions about working with lydia.partners for accounting, bookkeeping, tax, payroll, advisory, U.S. expansion, and systems support.',
    },
    '/industries': {
      title: 'Industries | lydia.partners',
      description:
        'Industry-specific accounting, tax, payroll, advisory, and systems support for restaurants, dental practices, construction, real estate, e-commerce, and more.',
    },
    '/newsletter': {
      title: 'Newsletter | lydia.partners',
      description:
        'Subscribe for practical lydia.partners updates on bookkeeping, tax readiness, payroll, business operations, advisory planning, and financial systems.',
    },
    '/onboarding': {
      title: 'Client Onboarding | lydia.partners',
      description:
        'Understand how lydia.partners organizes onboarding for accounting, bookkeeping, tax, payroll, advisory, documents, systems access, and recurring workflows.',
    },
    '/partners': {
      title: 'Professional Partners | lydia.partners',
      description:
        'lydia.partners coordinates with attorneys, bankers, insurance advisors, technology vendors, and other professionals around shared client goals.',
    },
    '/privacy': {
      title: 'Privacy Policy | lydia.partners',
      description:
        'Read lydia.partners privacy information covering website use, inquiry details, client communications, and data handling expectations.',
    },
    '/referrals': {
      title: 'Referrals | lydia.partners',
      description:
        'Refer a founder, family, operator, or growing business that needs calmer books, stronger systems, tax clarity, and year-round financial guidance.',
    },
    '/service-areas': {
      title: 'Service Areas | lydia.partners',
      description:
        'lydia.partners supports clients locally and remotely across New York, New Jersey, Connecticut, and other appropriate service areas.',
    },
    '/terms': {
      title: 'Terms of Use | lydia.partners',
      description:
        'Review lydia.partners website terms covering informational content, professional advice limitations, website use, and communications.',
    },
    '/security': {
      title: 'Security | lydia.partners',
      description:
        'Review lydia.partners client portal security practices covering login access, private document storage, signed downloads, and audit activity.',
    },
    '/disclaimer': {
      title: 'Website Disclaimer | lydia.partners',
      description:
        'Read lydia.partners disclaimers about informational website content, professional advice limitations, third-party tools, and regulated services.',
    },
    '/us-expansion': {
      title: 'U.S. Expansion Support | lydia.partners',
      description:
        'Accounting, payroll, tax-readiness, reporting, and systems setup for founders and businesses entering or growing in the U.S. market.',
    },
    '/who-we-help': {
      title: 'Who We Help | lydia.partners',
      description:
        'lydia.partners supports individuals, families, small business owners, growing teams, U.S. expansion clients, and operators with messy books or advisory needs.',
    },
    '/tax-resources': {
      title: 'Tax Resource Library | lydia.partners',
      description:
        'Tax organizers and planning guides for individuals, families, freelancers, and small business owners.',
    },
    '/client-document-checklist': {
      title: 'Client Document Checklist | lydia.partners',
      description:
        'A practical checklist of records to prepare before working with lydia.partners on bookkeeping, tax, payroll, advisory, or systems support.',
    },
    '/compliance-language': {
      title: 'Compliance Language Checklist | lydia.partners',
      description:
        'Internal launch guidance for reviewing CPA, tax, managed IT, wealth, testimonial, and regulated website language.',
    },
    '/practice-areas': {
      title: 'Practice Areas | lydia.partners',
      description:
        'Explore lydia.partners practice areas for individuals, families, small businesses, bookkeeping cleanup, tax planning, tax notices, monthly accounting, and owner advisory.',
    },
    '/business-health-check': {
      title: 'Business Health Check | lydia.partners',
      description:
        'A quick self-assessment for small business owners covering bookkeeping, cash flow, payroll, taxes, controls, and systems readiness.',
    },
    '/tax-calendar': {
      title: 'Tax Calendar | lydia.partners',
      description:
        'A practical tax, payroll, estimated tax, sales tax, and year-end planning reminder calendar for individuals and small business owners.',
    },
    '/tax-advice': {
      title: 'Tax Advice Center | lydia.partners',
      description:
        'Common tax questions for everyday people and small business owners, explained clearly with educational guidance and reminders to seek professional advice.',
    },
    '/start': {
      title: 'Start Here | lydia.partners',
      description:
        'Choose the lydia.partners path that best matches your needs, from messy books and payroll to U.S. expansion and systems support.',
    },
    '/': {
      title: 'lydia.partners - Kingdom Driven Finance, Accounting, Tax',
      description:
        'Lydia provides peace of mind through expert accounting, tax, advisory, payroll, systems support, and business services, guided by Christian values.',
    },
    '/about': {
      title: 'About — lydia.partners Advisory',
      description:
        'Learn about Lydia, a Christian values-focused accounting and financial advisory firm serving small business entrepreneurs with integrity and care.',
    },
    '/our-values': {
      title: 'Our Values — lydia.partners Advisory',
      description:
        'Discover the Lydia values that guide our work: Faith-Centered Purpose, Integrity, Wisdom, Stewardship, Excellence, and Compassion.',
    },
    '/services/nj-film-credits': {
      title: 'NJ Film Tax Credit | lydia.partners',
      description: 'New Jersey film and digital media tax credit advisory, production bookkeeping, crew payroll, NJEDA application support, and independent CPA verification.',
    },
    '/services': {
      title: 'Services — lydia.partners Advisory',
      description:
        'Lydia provides accounting, tax preparation, bookkeeping, fractional CFO, and M&A advisory services for small business owners guided by Christian values.',
    },
    '/sectors': {
      title: 'Sectors We Support | lydia.partners',
      description:
        'Explore the sectors lydia.partners supports, including home services, health care practices, hospitality, retail, professional services, and mission-driven organizations.',
    },
    '/resources': {
      title: 'Resources | lydia.partners',
      description:
        'Plain-English guides for bookkeeping, tax readiness, payroll, CFO support, systems, and better business operations.',
    },
    '/tools': {
      title: 'Tools & Checklists | lydia.partners',
      description:
        'Practical checklists for monthly close, payroll onboarding, tax season, managed IT security, and business readiness.',
    },
    '/contact': {
      title: 'Contact — lydia.partners Advisory',
      description:
        'Get in touch with lydia.partners. Schedule a consultation for accounting, tax, and financial advisory services.',
    },
    '/thank-you': {
      title: 'Thank You | lydia.partners',
      description:
        'Thank you for contacting lydia.partners. Your inquiry has been received and will be reviewed for the next appropriate step.',
    },
    '/pricing': {
      title: 'Pricing & Engagements | lydia.partners',
      description:
        'Explore lydia.partners engagement types for foundation, growth, and strategic accounting, advisory, and technology support.',
    },
    '/technology': {
      title: 'Technology Systems | lydia.partners',
      description:
        'Technology support for accounting systems, payroll systems, document management, dashboards, cybersecurity basics, and systems workflows.',
    },
  }

  if (exact[cleanPath]) return exact[cleanPath]

  if (cleanPath.startsWith('/services/')) {
    const service = serviceBySlug[cleanPath.replace('/services/', '')]
    if (service) {
      return {
        title: `${service.title} | lydia.partners`,
        description: service.description || service.intro,
      }
    }
  }

  if (cleanPath.startsWith('/sectors/')) {
    const sector = sectorBySlug[cleanPath.replace('/sectors/', '')]
    if (sector) {
      return {
        title: `${sector.title} | lydia.partners`,
        description: `Accounting, advisory, payroll, tax, and systems support for ${sector.title.toLowerCase()}.`,
      }
    }
  }

  if (cleanPath.startsWith('/industries/')) {
    const profile = industryProfileBySlug[cleanPath.replace('/industries/', '')]
    if (profile) {
      return {
        title: `${profile.title} Accounting & Advisory | lydia.partners`,
        description: profile.description,
      }
    }
  }

  if (cleanPath.startsWith('/practice-areas/')) {
    const page = practiceAreaBySlug[cleanPath.replace('/practice-areas/', '')]
    if (page) {
      return {
        title: `${page.title} | lydia.partners`,
        description: page.description,
      }
    }
  }

  if (cleanPath.startsWith('/tax-resources/')) {
    const page = taxResourceBySlug[cleanPath.replace('/tax-resources/', '')]
    if (page) {
      return {
        title: `${page.title} | lydia.partners`,
        description: page.description,
      }
    }
  }

  if (cleanPath.startsWith('/resources/')) {
    const article = resourceBySlug[cleanPath.replace('/resources/', '')]
    if (article) {
      return {
        title: `${article.title} | lydia.partners`,
        description: article.description,
      }
    }
  }

  if (cleanPath.startsWith('/service-areas/')) {
    const area = serviceAreaBySlug[cleanPath.replace('/service-areas/', '')]
    if (area) {
      return {
        title: `${area.title} | lydia.partners`,
        description: area.description,
      }
    }
  }

  if (cleanPath.startsWith('/tools/')) {
    const tool = toolBySlug[cleanPath.replace('/tools/', '')]
    if (tool) {
      return {
        title: `${tool.title} | lydia.partners`,
        description: tool.description,
      }
    }
  }

  if (cleanPath.startsWith('/us-expansion/')) {
    const page = usExpansionBySlug[cleanPath.replace('/us-expansion/', '')]
    if (page) {
      return {
        title: `${page.title} | lydia.partners`,
        description: page.description,
      }
    }
  }

  return defaultMeta
}

export function getMetaImagePath(path) {
  const cleanPath = normalizeRoute(path)
  const exact = {
    '/about': '/images/about.png',
    '/contact': '/images/contact.png',
    '/resources': '/images/resource.png',
    '/sectors': '/images/sector.png',
    '/services': '/images/service.png',
  }
  if (exact[cleanPath]) return exact[cleanPath]
  if (cleanPath.startsWith('/services/')) return '/images/service.png'
  if (cleanPath.startsWith('/resources/')) return '/images/resource.png'
  if (cleanPath.startsWith('/sectors/')) return '/images/sector.png'
  if (cleanPath.startsWith('/industries/')) return '/images/sector.png'
  return '/images/hero-mountain.png'
}

export function getRobotsPolicy(path) {
  const cleanPath = normalizeRoute(path)
  const noIndexPaths = new Set(['/404', '/compliance-language', '/privacy', '/terms', '/disclaimer'])
  return noIndexPaths.has(cleanPath) ? 'noindex,nofollow' : 'index,follow'
}

function titleizeSegment(segment) {
  return segment
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export function getCanonical(path) {
  const cleanPath = normalizeRoute(path)
  return `${siteConfig.domain}${cleanPath === '/' ? '/' : `${cleanPath}/`}`
}

export function getOgImageUrl(path) {
  return `${siteConfig.domain}${getMetaImagePath(path)}`
}

export function getStructuredData(path) {
  const cleanPath = normalizeRoute(path)
  const canonical = getCanonical(cleanPath)
  const meta = getPageMeta(cleanPath)
  const segments = cleanPath === '/' ? [] : cleanPath.slice(1).split('/')

  const organization = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'AccountingService', 'ProfessionalService'],
    name: siteConfig.companyName,
    legalName: siteConfig.legalName,
    url: siteConfig.domain,
    email: siteConfig.email,
    logo: `${siteConfig.domain}/images/logo.png`,
    image: getOgImageUrl(cleanPath),
    areaServed: siteConfig.serviceArea,
    sameAs: [],
  }

  if (siteConfig.phone) organization.telephone = siteConfig.phone

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.companyName,
    url: siteConfig.domain,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteConfig.domain}/resources?query={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }

  const webpage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: meta.title,
    description: meta.description,
    url: canonical,
    isPartOf: {
      '@type': 'WebSite',
      name: siteConfig.companyName,
      url: siteConfig.domain,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.companyName,
      url: siteConfig.domain,
    },
    inLanguage: 'en-US',
  }

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: siteConfig.domain,
    },
  ]

  let pathAccumulator = ''
  segments.forEach((segment, index) => {
    pathAccumulator += `/${segment}`
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: index + 2,
      name: titleizeSegment(segment),
      item: `${siteConfig.domain}${pathAccumulator}`,
    })
  })

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  }

  return [organization, website, webpage, breadcrumbs]
}
