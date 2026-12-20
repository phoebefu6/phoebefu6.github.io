import { liveCourseTotal, projects } from './projects'

export const profile = {
  name: 'Phoebe Fu',
  fullName: 'Phoebe Fu',
  role: 'Data & AI Leader · Builder · Fractional CDAIO',
  tagline: 'I turn data and AI into products, teams, and decisions that ship.',
  intro:
    'Head of Data Science & Applied AI at example-company. 12 years building and scaling data and AI teams across ecommerce, healthcare, banking, consulting, and retail. Certified Chief Data, Analytics and AI Officer (NUS, Full Marks). I set the data and AI agenda end to end and own what ships: roadmap, quality, guardrails and governance.',
  philosophy:
    'Strategy decks do not move metrics. Working systems do.',
  location: 'Singapore',
  /**
   * Keep EMPTY - decided by Phoebe 2026-12-19. Every call to action goes to LinkedIn so she can
   * screen contacts (they must follow or connect first). A public email invites scams.
   */
  email: '',
  socials: {
    linkedin: 'https://www.linkedin.com/in/phoebe-fu-50168895',
    github: 'https://github.com/phoebefu6',
  },
  expertise: [
    'Enterprise Data & AI Strategy',
    'AI Operating Models',
    'Data Governance & Responsible AI',
    'Search & Recommendation Systems',
    'Experimentation & A/B Testing',
    'KPI Systems & Data Products',
    'Team Building (0 to 30+)',
    'AI & Data Literacy Training',
  ],
}

/** The ONE main call to action: email when set, otherwise LinkedIn. Every "Book a call" button reads this. */
export const primaryCta = {
  href: profile.email
    ? `mailto:${profile.email}?subject=${encodeURIComponent('Intro call')}`
    : profile.socials.linkedin,
  external: !profile.email,
}

export interface Stat {
  label: string
  value: number
  suffix: string
}

/**
 * Products live on GitHub = every live course + the non-course flagships + this site.
 * The series anchor card is not double-counted: it points at the courses already counted.
 * Derived, so a course or flagship change can never leave a stale number on the page.
 */
const nonCourseFlagships = projects.filter((p) => p.id !== 'learn-with-phoebe').length
export const productsLiveOnGitHub = liveCourseTotal + nonCourseFlagships + 1

export const stats: Stat[] = [
  { label: 'Years in data & AI', value: 12, suffix: '+' },
  { label: 'Largest team scaled', value: 30, suffix: '+' },
  { label: 'Industries served', value: 7, suffix: '' },
  { label: 'Data products launched', value: 25, suffix: '+' },
  { label: 'Trainings delivered', value: 20, suffix: '+' },
  { label: 'Products live on GitHub', value: productsLiveOnGitHub, suffix: '' },
]

export const education: { degree: string; school: string; year: string; note?: string }[] = [
  {
    degree: 'Transforming Your Business with AI, Executive Program',
    school: 'INSEAD',
    year: '2026',
  },
  {
    degree: 'Chief Data, Analytics and AI Officer, Executive Program',
    school: 'National University of Singapore',
    year: '2025',
    note: 'Full Marks',
  },
]

export const certifications = [
  'Google Cloud Certified, Generative AI Leader (2026)',
  'IBM Data Science Professional Certificate (2022)',
  'Google Data Analytics Certificate',
  'Data Governance in the Age of Big Data, GST',
  'Excellent Service Award, Bank of China',
]
