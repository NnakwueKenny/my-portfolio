export const profile = {
  familiarName: 'Kene',
  fullName: 'Kenechukwu Nnakwue',
  brandName: 'CodeHermit',
  title: 'Senior Software Engineer',
  location: 'Nigeria',
  summary:
    'Senior software engineer with 9+ years building backend, frontend, and infrastructure systems, with hands-on technical leadership from architecture through production support.',
  email: 'nnakwuekenny@gmail.com',
  github: 'https://github.com/NnakwueKenny',
  linkedin: 'https://www.linkedin.com/in/kenechukwu-nnakwue-a854081b5',
  twitter: 'https://x.com/iamcodehermit',
  /** CodeHermit, the content studio: short videos about code, AI and computers, and articles. */
  youtube: 'https://www.youtube.com/@iamcodehermit',
  instagram: 'https://www.instagram.com/iamcodehermit',
  facebook: 'https://www.facebook.com/iamcodehermit',
  devto: 'https://dev.to/codehermit',
  resume: '/Kenechukwu_Nnakwue_CV_2026.pdf',
};

/** Where CodeHermit, the content studio, publishes. */
export const studioLinks = [
  { name: 'YouTube', href: profile.youtube, note: 'Short explainers and longer walk-throughs' },
  { name: 'Instagram', href: profile.instagram, note: 'Reels about code, AI and computers' },
  { name: 'Facebook', href: profile.facebook, note: 'Videos and posts from the studio' },
  { name: 'X', href: profile.twitter, note: 'Quick notes and updates' },
  { name: 'DEV', href: profile.devto, note: 'Articles and longer write-ups' },
];

export const capabilities = [
  'TypeScript',
  'JavaScript',
  'Python',
  'SQL',
  'PHP',
  'React',
  'Next.js',
  'React Native',
  'Angular',
  'Vue',
  'Node.js',
  'Express.js',
  'NestJS',
  'FastAPI',
  'Django',
  'Laravel',
  'PostgreSQL',
  'MongoDB',
  'RabbitMQ',
  'Redis',
  'Docker',
  'GitHub Actions',
  'Linux',
  'AWS',
  'Azure',
];

export type Project = {
  slug: string;
  title: string;
  year: string;
  description: string;
  overview: string;
  image: string;
  url: string;
  role: string;
  contribution: string;
  contributionDetails: string;
  highlights: string[];
  tags: string[];
  storyHeading?: string;
  contributionHeading?: string;
  surfaces?: string;
  featured?: boolean;
  imagePosition?: string;
  /** Intrinsic aspect ratio of `image`, so its plate fits it exactly with no bars or cropping. */
  imageRatio?: string;
};

export const projects: Project[] = [
  {
    slug: 'pilotly',
    title: 'Pilotly',
    year: '2025',
    description: 'Audience research for studios and streamers, with in-house models that analyse video.',
    overview:
      'Pilotly is a creative research firm for companies that make content: TV shows, films, trailers, promos, games and podcasts. Its own platform screens content securely to audiences in more than 30 markets, captures moment-to-moment sentiment and tune-outs, and adds a content intelligence layer that breaks a video into scenes and moments, identifies characters and describes what is on screen. Clients include Amazon Studios, Audible, Paramount+, Sony and Warner Bros. Discovery.',
    image: '/images/projects/pilotly.jpg',
    url: 'https://www.pilot.ly',
    role: 'Engineering lead, video analysis',
    storyHeading: 'Audience research for the companies that make what people watch.',
    contributionHeading: 'Leading the video-analysis work and the models behind it.',
    contribution:
      'Led and supervised the engineers building the video-analysis side of the platform and the in-house models it runs on, in Python.',
    contributionDetails:
      "Through Punch Group, I led the engineering work on Pilotly's video analysis: supervising the team, reviewing its work and building alongside it. We developed in-house models in Python that analyse video content, so the platform can turn what is on screen into data the research team and its clients can use.",
    highlights: [
      'Led and supervised the engineers working on video analysis.',
      'Built in-house models in Python for analysing video content.',
      'Worked on a platform used by studios and streamers including Amazon Studios, Sony and Warner Bros. Discovery.',
    ],
    tags: ['Python', 'Machine learning', 'Computer vision', 'Video analysis'],
    featured: true,
  },
  {
    slug: 'notjustevent',
    title: 'NotJustEvent',
    year: '2025',
    description: 'An all-in-one event management and ticketing platform.',
    overview:
      'NotJustEvent gives organisers one place to create events, sell and validate tickets, manage promotions, and follow payment activity. It also provides the backend foundation needed for attendees to discover events and move through a dependable purchase journey.',
    image: '/images/projects/notjustevent.jpg',
    url: 'https://notjustevent.com',
    role: 'Lead software engineer',
    contribution:
      'Led backend delivery across event creation, ticketing, payments, promo-code workflows, and the APIs powering the product experience.',
    contributionDetails:
      'I built the backend platform from the ground up and now lead the engineering team responsible for its continued delivery. My work includes the event and ticketing services, payment integrations, promotional-code behaviour, API design, code review, and the technical decisions supporting a product used by more than 10,000 active users.',
    highlights: [
      'Designed and delivered the event-management and ticketing services.',
      'Integrated Stripe and Paystack across the ticket-purchase lifecycle.',
      'Led a five-person engineering team and introduced Docker into the delivery workflow.',
    ],
    tags: ['Next.js', 'Node.js', 'TypeScript', 'MongoDB', 'Azure', 'Docker'],
    featured: true,
  },
  {
    slug: 'flamepay',
    title: 'FlamePay',
    year: '2026',
    description:
      'Mobile-first LPG prepayment and redemption for Nigerian households and verified partner gas stations.',
    overview:
      'FlamePay is a mobile-first LPG prepayment and redemption platform built for Nigerian households and verified partner stations. Station Lock lets a customer buy a fixed gas quantity at one selected station for a clear 10-day window, while Flexible Naira keeps value Naira-backed until the customer chooses an available station at redemption. Customer, station, and administrative products share one traceable operational system.',
    image: '/images/projects/flamepay.jpg',
    url: 'https://flamepay.netlify.app',
    role: 'Technical founder, product architecture and full-stack engineering',
    surfaces: 'Customer app, station app, administration, API and public web',
    storyHeading: 'Two ways to prepare for a refill, backed by one traceable system.',
    contributionHeading: 'From customer payment to station redemption.',
    contribution:
      'Architected and built the product across customer and station applications, administration, payments, ledger-backed value, redemption, background processing, and public delivery.',
    contributionDetails:
      'I shaped FlamePay from product rules and interaction design through system architecture and implementation. The work spans universal React Native and Expo applications for customers and station teams, Next.js public and administrative surfaces, FastAPI services, a PostgreSQL source-of-truth ledger, Celery and Redis background processing, Paystack payment flows, and a containerised deployment foundation. I also established the engineering system, design tokens, auditability rules, and verification practices used across the product.',
    highlights: [
      'Built the customer and station journeys for authentication, Station Lock, Flexible Naira, vouchers, partial redemption, and transaction records.',
      'Designed traceable payment, ledger, settlement, notification, and administrative workflows with idempotent value-changing operations.',
      'Delivered the public website on Netlify and a Docker-based deployment foundation for the API, worker, scheduler, PostgreSQL, and Redis services.',
    ],
    tags: [
      'Next.js',
      'React',
      'React Native',
      'Expo',
      'Expo Router',
      'TypeScript',
      'JavaScript',
      'NativeWind',
      'Tailwind CSS',
      'Python',
      'FastAPI',
      'Pydantic',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'Redis',
      'Celery',
      'Docker',
      'Docker Compose',
      'Paystack',
      'Termii',
      'Resend',
      'OpenAPI',
      'Zod',
      'Jest',
      'Pytest',
      'Playwright',
      'pnpm',
      'Netlify',
    ],
    featured: true,
  },
  {
    slug: 'yacht-crew-center',
    title: 'Yacht Crew Center',
    year: '2025',
    description: 'Maritime crew management, recruitment, and compliance platform.',
    overview:
      'Yacht Crew Center combines crew discovery, recruitment information, certification records, and maritime compliance in a mobile-ready product. It gives crew members and the teams hiring them a shared place to manage the information that determines whether someone is ready for a role.',
    image: '/images/projects/yacht-crew-center.jpg',
    url: 'https://yachtcrewcenter.com',
    role: 'Engineering lead',
    contribution:
      'Led delivery of a mobile-ready platform for crew discovery, certification management, and maritime compliance workflows.',
    contributionDetails:
      'I led the engineering delivery across the responsive product experience and the services supporting recruitment and compliance. The work focused on keeping detailed crew and certification information usable, maintaining clear workflow states, and establishing a platform structure that could grow with new operational requirements.',
    highlights: [
      'Connected crew discovery and recruitment workflows in one responsive experience.',
      'Structured certification records and maritime compliance information for practical review.',
      'Guided implementation decisions across the frontend, services, and PostgreSQL data layer.',
    ],
    tags: ['Next.js', 'Node.js', 'Python', 'PostgreSQL', 'Azure'],
    featured: true,
  },
  {
    slug: 'entrecore',
    title: 'Entrecore',
    year: '2025',
    description: 'Organized intelligence platform for business leaders.',
    overview:
      'Entrecore helps leadership teams turn fragmented business information into structured, decision-ready intelligence. Rather than leaving important context scattered across tools and documents, the platform creates a clearer system for organising knowledge and bringing relevant information into view.',
    image: '/images/projects/entrecore.jpg',
    url: 'https://entrecore.com',
    role: 'Engineering lead and systems architect',
    contribution:
      'Led the engineering direction for a system that organises fragmented business information and turns it into useful, decision-ready intelligence.',
    contributionDetails:
      'As engineering lead and systems architect, I defined the technical direction across the product interface, application services, data-processing work, and relational data layer. I also shaped the containerised delivery approach used to run the platform in Microsoft Azure environments.',
    highlights: [
      'Defined clear boundaries between the product interface, APIs, and data-processing services.',
      'Designed the PostgreSQL-backed foundation for structured business information.',
      'Established Docker-based delivery for services running in Microsoft Azure.',
    ],
    tags: ['Next.js', 'Node.js', 'Python', 'PostgreSQL', 'Azure', 'Docker'],
    featured: true,
  },
  {
    slug: 'skybod-carepass',
    title: 'Skybod CarePass',
    year: '2026',
    description: 'Compliance and jobs marketplace for the UK care industry.',
    overview:
      'Skybod CarePass brings job discovery and workforce compliance into one product for the UK care industry. Care professionals can maintain the information required to demonstrate readiness for work, while providers can find suitable people and review the records that support a hiring decision.',
    image: '/images/projects/skybod-carepass.jpg',
    url: 'https://skybodcarepass.com',
    role: 'Product architecture and full-stack engineering',
    contribution:
      'Designed a platform that connects care providers with verified carers while centralising compliance documents, verification workflows, and job discovery.',
    contributionDetails:
      'I led the product architecture and full-stack implementation, turning separate job and compliance requirements into a coherent set of user journeys. The work covered the web experience, service boundaries, document and verification states, data modelling, and a containerised development and delivery workflow.',
    highlights: [
      'Structured carer profiles, compliance records, and verification states around real product workflows.',
      'Connected provider discovery and care-professional job journeys in one platform.',
      'Built the frontend and backend foundations and containerised the services with Docker.',
    ],
    tags: ['Next.js', 'NestJS', 'TypeScript', 'MongoDB', 'Docker'],
  },
  {
    slug: 'naijagrocer',
    title: 'NaijaGrocer',
    year: '2025',
    description: 'Subscription-based food packs and grocery delivery across Nigeria.',
    overview:
      'NaijaGrocer turns recurring household food shopping into a more manageable digital service. Customers can choose curated food packs, subscribe to repeat orders, spread payments through wallet instalments, and coordinate delivery without losing sight of order or payment status.',
    image: '/images/projects/naijagrocer.jpg',
    url: 'https://naijagrocer.com',
    role: 'Product engineering and technical delivery',
    contribution:
      'Built the product experience around curated food packs, subscriptions, wallet instalments, referrals, payment processing, inventory, and delivery scheduling.',
    contributionDetails:
      'I worked across product engineering and technical delivery, translating a multi-part commercial model into clear customer and operational flows. The implementation connects subscriptions, wallets, referrals, payments, stock, and delivery scheduling while keeping the purchasing experience understandable on smaller screens.',
    highlights: [
      'Implemented the food-pack, subscription, wallet-instalment, and referral journeys.',
      'Integrated Paystack and handled the payment states surrounding customer orders.',
      'Connected inventory and delivery scheduling to the customer-facing product flow.',
    ],
    tags: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Paystack'],
  },
  {
    slug: 'credway',
    title: 'Credway',
    year: '2026',
    description: 'Media-first marketing website for a Nigerian moving and storage company.',
    overview:
      'Credway needed a website that could explain a trust-dependent service without burying visitors in logistics language. The finished experience gives moving, storage, and related services a clear hierarchy, reinforces the company’s local positioning and service commitments, and keeps a direct enquiry path close to every decision point.',
    image: '/images/projects/credway.jpg',
    url: 'https://credway.com.ng',
    role: 'Product design and frontend engineering',
    contribution:
      'Designed and built a responsive, static-first website that establishes Credway’s service hierarchy, local positioning, customer commitments, and direct enquiry paths, with a reusable design system and Netlify delivery.',
    contributionDetails:
      'I shaped the experience from information architecture through frontend delivery. That included defining reusable page patterns, balancing photography with concise service content, building the responsive implementation, and preparing the site for fast, dependable static delivery on Netlify.',
    highlights: [
      'Translated the service catalogue into a clear navigation and page hierarchy.',
      'Built reusable responsive sections instead of one-off landing-page blocks.',
      'Created focused enquiry journeys and prepared the production delivery setup.',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Netlify'],
  },
  {
    slug: 'yoris-africa',
    title: 'Yoris Africa',
    year: '2024',
    description: 'Digital product platform for a logistics company.',
    overview:
      'Yoris Africa’s digital platform supports the operational activity behind a logistics business. It combines customer-facing and administrative capabilities with the APIs and asynchronous services required to keep high-volume requests and internal workflows moving reliably.',
    image: '/images/projects/yoris-africa.jpg',
    url: 'https://yoris.africa',
    role: 'Software engineer',
    contribution:
      'Built and maintained APIs, introduced a microservice workflow with RabbitMQ, revamped the administration interface, and supported containerised delivery.',
    contributionDetails:
      'I worked across backend systems, internal product tooling, and technical delivery. I built TypeScript APIs serving more than 50,000 daily requests, introduced RabbitMQ-based service workflows, rebuilt key parts of the React administration experience, and used Docker to make deployments faster and more repeatable.',
    highlights: [
      'Built and maintained TypeScript APIs handling more than 50,000 daily requests.',
      'Introduced RabbitMQ-based services for asynchronous operational workflows.',
      'Improved the React administration product and containerised delivery with Docker.',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Docker'],
  },
];

export type Experience = {
  company: string;
  title: string;
  period: string;
  mode: string;
  logo?: string;
  current?: boolean;
  summary: string;
};

export const experiences: Experience[] = [
  {
    company: 'Techsense Developers',
    title: 'Head of Engineering',
    period: 'Nov 2025 — Present',
    mode: 'Part-time',
    logo: '/images/techsensedev-logo.jpeg',
    current: true,
    summary:
      'Lead the engineering team, set technical direction, oversee scalable frontend and backend systems, and establish practical standards for code review, documentation, CI/CD, release quality, and technical debt.',
  },
  {
    company: 'NotJustEvent',
    title: 'Lead Software Engineer',
    period: 'Jul 2023 — Present',
    mode: 'Startup',
    logo: '/images/notjustevent-logo.jpeg',
    current: true,
    summary:
      'Built the backend platform from scratch, designed event and ticketing microservices, integrated Stripe and Paystack, and lead a five-person engineering team delivering systems used by more than 10,000 active users.',
  },
  {
    company: 'LogRocket',
    title: 'Content Advisory Board Member',
    period: 'Jan 2022 — Present',
    mode: 'Remote',
    logo: '/images/logrocket-logo.png',
    current: true,
    summary:
      'Review developer-focused articles and videos, provide actionable technical feedback, and contribute industry insight to editorial strategy and content direction.',
  },
  {
    company: 'Punch Group',
    title: 'Software Engineering Lead / Software Engineer',
    period: 'Jan 2025 — Jul 2025',
    mode: 'Miami, US',
    logo: '/images/punch-group-logo.jpeg',
    summary:
      'Led cross-functional technical execution from solution design through delivery, improved production features, reviewed architecture and code, and worked with product and design to strengthen maintainability and release quality.',
  },
  {
    company: 'Yoris Africa',
    title: 'Software Engineering Lead',
    period: 'Jan 2023 — Jan 2025',
    mode: 'Remote',
    logo: '/images/yoris-logo.jpeg',
    summary:
      'Built TypeScript APIs serving more than 50,000 daily requests, designed RabbitMQ-based services, improved the React administration experience, and reduced deployment time through Docker-based delivery.',
  },
  {
    company: 'STLEMLab NG',
    title: 'Full-stack Web Developer',
    period: 'Oct 2021 — Dec 2022',
    mode: 'On-site',
    logo: '/images/stemlab-logo.png',
    summary:
      'Led client web products from requirements through launch using React and Node.js, mentored junior developers, and introduced ESLint and pull-request review workflows.',
  },
  {
    company: 'Freelance',
    title: 'Web Developer',
    period: 'Jul 2017 — Oct 2021',
    mode: 'Upwork & direct clients',
    summary:
      'Built customer-facing websites and web applications, worked directly with clients from requirements through revisions, and delivered complete solutions using HTML, CSS, Bootstrap, and JavaScript.',
  },
];
