import shelvesData from './course-shelves.json'

export type ProjectStatus = 'Live' | 'Beta' | 'Research' | 'Internal' | 'Open Source'

export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  status: ProjectStatus
  tech: string[]
  icon: string
  /** Peach accent bar instead of plum - reserved for the course-series anchor card */
  peach?: boolean
  link?: string
  repo: string
  detail: string
}

export interface CourseShelf {
  id: string
  name: string
  /** number of live, verified course sites on this shelf */
  liveCount: number
  samples: string
  icon: string
}

// Grounded in the repos actually published at github.com/phoebefu6

/**
 * Tier 2 - the Learn with Phoebe course library, grouped into shelves.
 *
 * The shelf definitions AND their live counts come from course-shelves.json,
 * which `scripts/sync-course-counts.mjs` regenerates from the hub's own
 * courses.json on every deploy. Never hand-edit a count here or there - it is
 * overwritten, and hand-editing is exactly what let this page claim 110 live
 * courses while 126 were published.
 *
 * To change a shelf's name, grouping, samples or icon, edit course-shelves.json.
 * `move` (Mind & Movement) is excluded from the site by design.
 */
export const shelves: CourseShelf[] = shelvesData.shelves.map(({ id, name, liveCount, samples, icon }) => ({
  id,
  name,
  liveCount,
  samples,
  icon,
}))

/** Single source of truth for the live-course total - every count on the page derives from it */
export const liveCourseTotal = shelves.reduce((n, s) => n + s.liveCount, 0)

/**
 * Tier 1 - flagship cards.
 * This set and its order mirror Phoebe's GitHub home page (pinned repos + the
 * "Start anywhere" table in github.com/phoebefu6). Keep the two in sync: if a
 * repo is unpinned there, it leaves here too.
 */
export const projects: Project[] = [
  {
    id: 'learn-with-phoebe',
    name: 'Learn with Phoebe',
    tagline: `${liveCourseTotal} live courses, one series`,
    description:
      'The full course library - data engineering, data science, AI engineering, governance, applied AI, and builder tools, each taught as a hands-on session series and published live on GitHub Pages. Anchors the shelf grid below.',
    status: 'Live',
    tech: [`${liveCourseTotal} courses`, 'HTML', 'GitHub Pages'],
    icon: 'GraduationCap',
    peach: true,
    link: 'https://phoebefu6.github.io/learn-with-phoebe/',
    repo: 'https://github.com/phoebefu6/learn-with-phoebe',
    detail:
      `## One series, ${liveCourseTotal} live courses\n\nEvery course follows the same format: focused sessions, hands-on exercises, a live site anyone can open - built in public, taught for real teams. The course shelf is the front door to all of them.\n\n## The shelves\n\n- **Data, Analytics & Engineering** - SQL, warehouse, dbt, pipelines, streaming, entity resolution\n- **AI & LLMs** - Claude, prompting, RAG, evals, agents, MCP\n- **Applied AI** - AI doing real work, from finance and law to coding, decks, and writing\n- **Data Science & Machine Learning** - stats, ML, causal inference, Bayesian, forecasting\n- **Governance, Ops & Security** - GDPR, PDPA, the EU AI Act, DataOps, SLOs, access control\n- **Builder Tools & Docs** - GitHub, HTML, markdown, diagrams, data visualization, visual thinking, web3, quantum, IoT\n- **Leadership, Product & Business** - strategic thinking, PMO, communication, product design, economics and finance, shipping\n\n## Why\n\nTeams do not need another content library. They need courses short enough to finish and practical enough to change how they work on Monday.`,
  },
  {
    id: 'agent-skills-phoebe-picks',
    name: 'Agent Skills: Phoebe Picks',
    tagline: 'Skill teardowns, field-tested by shipping with each one',
    description:
      'Reviews of agent skills as workflow packages for Claude Code, Codex, Cursor, and other coding agents - scored and shortlisted into the picks actually worth testing, keeping, or adapting.',
    status: 'Live',
    tech: ['JavaScript', 'GitHub Pages', 'Claude skills', 'Codex'],
    icon: 'Star',
    link: 'https://phoebefu6.github.io/agent-skills-phoebe-picks/',
    repo: 'https://github.com/phoebefu6/agent-skills-phoebe-picks',
    detail:
      '## What it is\n\nNot a human learning directory - a review of skills as **agent workflow packages**: reusable instructions, guardrails, scripts, and validation routines that help a coding agent produce real artifacts.\n\n## The scoring layer\n\nThe broad awesome-claude-skills corpus gets filtered into **Phoebe Picks**: the skills worth actually testing, keeping, or adapting into a working agent library.\n\n## Why\n\nThe skills ecosystem is exploding and unvetted. Someone has to try them for real.',
  },
  {
    id: 'phoebe-data-skills',
    name: "Phoebe's Data Skills",
    tagline: 'Data skills you can install, not just read',
    description:
      'Claude skills that run the real analysis on your own schema instead of a tutorial you read. One retail platform is carried across the full stack - raw dump to lake to warehouse to marts to scorecard to agent - with every chart from a reproducible run.',
    status: 'Live',
    tech: ['Python', 'DuckDB', 'Claude skills', 'GitHub Pages'],
    icon: 'PackageCheck',
    link: 'https://phoebefu6.github.io/phoebe-data-skills/',
    repo: 'https://github.com/phoebefu6/phoebe-data-skills',
    detail:
      '## What it is\n\nInstallable skills, not readable tutorials. Each one hands Claude a schema and a decision question, then runs the same six steps on real rows: input, sample data, objective, find-skills, code and charts, expert review.\n\n## One platform, four layers\n\nEverything runs on Everrest, a fictional B2B2C retail platform, so the layers stack instead of scattering:\n\n- **Infrastructure** - raw dump to a queryable DuckDB star schema with a data contract, plus a schema-diff audit across a nine-server estate\n- **Data analytics** - decision-first EDA, a board scorecard where nothing is hand-typed, and a real fail-fix-pass data-quality gate\n- **Data science** - a Codex-assembled forensic toolbox, RFM segmentation, and a sales forecast with honest backtests and a costed buy\n- **Gen AI** - a grounded agent on the warehouse, shown getting it wrong and then self-correcting\n\n## Why it is different\n\nThe sample data has defects planted on purpose, so the analysis can be graded on whether it caught them. Version one of each analysis is kept with its real flaws; reviewer lenses tear it apart and version two applies the fixes, with the before and after on the page.',
  },
  {
    id: 'phoebe-the-builder',
    name: 'One Data Platform',
    tagline: 'A new mini AI product every day, converging into one platform',
    description:
      'The daily build log: data infrastructure tools, AI utilities, and analytics products shipped one per day, all converging into One Data Platform - one governed home for the whole data team.',
    status: 'Live',
    tech: ['Python', 'Jupyter', 'GitHub Pages', 'Claude Code'],
    icon: 'Layers',
    link: 'https://phoebefu6.github.io/phoebe-the-builder/',
    repo: 'https://github.com/phoebefu6/phoebe-the-builder',
    detail:
      '## The idea\n\nI see problems as opportunities. I build solutions to solve them. I ship products - one mini AI product every day, each solving a real data-team problem.\n\n## What is inside\n\n- A data infrastructure toolkit: CSV-to-PostgreSQL loader, schema diff tool, API-to-warehouse connector, data freshness monitor, PII detector and masker, ERD generator, dbt model generator, data lineage visualizer, and more\n- A live homepage listing every build with links to its code and notebook\n- A wiki walking through the design thinking\n\n## Where it is going\n\nThe builds converge into One Data Platform - one governed front door for a DA/DE/DS/AI team, built on open-source foundations instead of rebuilding a lakehouse.',
  },
  {
    id: 'sketch-ideas-with-phoebe',
    name: 'Worth a Thousand Words',
    tagline: 'Data and AI, explained in pictures',
    description:
      'A gallery of visual explainers: the ideas that blur in meetings - tokens, guardrails, averages, forecasts - designed until they land in two seconds. Every prompt is published, so anyone can check the work or copy it.',
    status: 'Live',
    tech: ['Python', 'HTML', 'Midjourney', 'GitHub Pages'],
    icon: 'Palette',
    link: 'https://phoebefu6.github.io/sketch-ideas-with-phoebe/',
    repo: 'https://github.com/phoebefu6/sketch-ideas-with-phoebe',
    detail:
      '## The rule\n\nIf it takes a paragraph, it is not designed yet. Every mark has one meaning.\n\n## What is on the wall\n\nOne folder per work, each with the original image, its metadata, the idea behind it, and a case-study page on how it was made. Formats range across infographics, data portraits, concept maps, posters, cheatsheets and illustration, filterable by topic, style and tool.\n\n## Why publish the prompts\n\nAn explainer that cannot be checked is decoration. The recipe ships with the image - the prompt, the tool, and the reasoning - so the work is reproducible and arguable.',
  },
  {
    id: 'book-visuals-with-phoebe',
    name: 'Book Visuals',
    tagline: 'Big books, one argument map each',
    description:
      'My reading notes on big books, turned into one explorable map per book: fold, zoom and rearrange the ideas as a mind map, cards, timeline or outline. Shaped by real problems I am working through, with my own ideas and reflections - notes, not the books.',
    status: 'Live',
    tech: ['HTML', 'JavaScript', 'XMind', 'GitHub Pages'],
    icon: 'BookOpen',
    link: 'https://phoebefu6.github.io/book-visuals-with-phoebe/',
    repo: 'https://github.com/phoebefu6/book-visuals-with-phoebe',
    detail:
      '## The idea\n\nA big book is one argument. I map it once, in my own words, so I can see the whole shape before going back to the pages that matter.\n\n## What is inside\n\nOne studio per book with four views - mind map, cards, timeline and outline - plus the one big idea and a hand-drawn sketch of how it works. Chinese books keep the original terms next to each topic. Every studio can be edited and saved, and exports to XMind.\n\n## Notes, not the books\n\nThese are my personal notes and reflections, not a summary or substitute for any book, and not endorsed by any author or publisher. Go to the book for the full reading.',
  },
]

/** The course shelf hub - front door to every live course */
export const courseHubLink = 'https://phoebefu6.github.io/learn-with-phoebe/'
