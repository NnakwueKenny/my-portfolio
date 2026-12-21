/**
 * Everything the site says, in one place. Pages and components read from here;
 * to change wording, a project, a role or a link, change it here and nowhere else.
 */

export const profile = {
  familiarName: 'Kene',
  fullName: 'Kenechukwu Nnakwue',
  displayName: 'Kene Nnakwue',
  brandName: 'CodeHermit',
  title: 'Senior software engineer',
  location: 'Lagos, Nigeria',
  timeZone: 'Africa/Lagos',
  summary:
    'Senior software engineer with more than nine years building backend, frontend and infrastructure, and leading the teams that keep products running.',
  email: 'nnakwuekenny@gmail.com',
  github: 'https://github.com/NnakwueKenny',
  linkedin: 'https://www.linkedin.com/in/kenechukwu-nnakwue-a854081b5',
  devto: 'https://dev.to/codehermit',
  resume: '/Kenechukwu_Nnakwue_CV_2026.pdf',
  replyTime: 'I usually reply within a day.',
} as const;

export type Device = 'desktop' | 'tablet' | 'phone';

export type Project = {
  slug: string;
  title: string;
  /** The years the work ran, as shown beside the role. */
  period: string;
  role: string;
  url: string;
  /** One line that says what the product is. */
  line: string;
  /** The short paragraph under a project frame: what it is and what I did. */
  summary: string;
  stack: string;
  overview: string;
  part: string;
  points: string[];
  tags: string[];
  /** The captures of the live site in public/images/v3, and which widths exist for it. */
  capture: { key: string; devices: Device[] };
  /** The project's own colour behind its frame, the text colour on it, and the page colour of a short capture. */
  colour: { stage: string; on: string; page?: string };
  /** Shown on the home page. */
  featured: boolean;
  /** Takes the full width in the work grid. */
  wide: boolean;
};

export const projects: Project[] = [
  {
    "slug": "notjustevent",
    "title": "NotJustEvent",
    "period": "2023 to now",
    "role": "Co-founder & CTO",
    "url": "https://notjustevent.com",
    "line": "An all-in-one event management and ticketing platform.",
    "summary": "An event and ticketing platform with more than 10,000 active users. I designed and built all of it: the mobile app, the web app, the backend and the infrastructure on Azure. I lead the five engineers who carry it forward.",
    "stack": "Next.js, Node.js, TypeScript, MongoDB, Azure, Docker. Payments with Stripe and Paystack.",
    "overview": "NotJustEvent gives organisers one place to create events, sell and validate tickets, manage promotions and follow payment activity. Attendees discover events and buy tickets on the web or in the mobile app, through a purchase journey they can depend on.",
    "part": "I am a co-founder of NotJustEvent and its chief technology officer. I designed and built the entire product: the mobile app, the web app, the backend services and the infrastructure behind them, and I now lead the engineering team that carries it forward. That covers event creation and ticketing, Stripe and Paystack payments, promo codes, API design, code review and every technical decision behind a product used by more than 10,000 active users.",
    "points": [
      "Co-founded the company and lead its technology as CTO.",
      "Designed and built the whole product: the mobile app, the web app, the backend and the infrastructure.",
      "Set up the infrastructure on Azure, with Docker in the delivery workflow.",
      "Integrated Stripe and Paystack across the ticket-purchase lifecycle.",
      "Lead a five-person engineering team."
    ],
    "tags": [
      "Next.js",
      "Node.js",
      "TypeScript",
      "MongoDB",
      "Azure",
      "Docker"
    ],
    "capture": {
      "key": "nje",
      "devices": [
        "desktop",
        "tablet",
        "phone"
      ]
    },
    "colour": {
      "stage": "#B51749",
      "on": "#FFFFFF"
    },
    "featured": true,
    "wide": true
  },
  {
    "slug": "pilotly",
    "title": "Pilotly",
    "period": "2025",
    "role": "Engineering lead, video analysis",
    "url": "https://www.pilot.ly",
    "line": "Audience research for studios and streamers, with in-house models that break video into scenes, characters and moments.",
    "summary": "Audience research for studios and streamers. I led the engineers behind its video analysis and built alongside them: in-house Python models that break a film into scenes, name the characters on screen and tag the emotion of each moment, all tied to a timecode.",
    "stack": "Python, machine learning, computer vision. The frame shows Pilotly’s public site; my work sits behind it.",
    "overview": "Pilotly is a creative research company for the businesses that make content: studios, streamers, networks, publishers and brands. Before a film, series, trailer, game or podcast is released, Pilotly shows it to real audiences in more than 30 markets and measures how they react, moment by moment. Clients include Netflix, Amazon Studios, Apple TV+, Paramount+, Sony and Warner Bros. Discovery.",
    "part": "Through Punch Group, I led and supervised the engineers working on Pilotly’s video analysis, and built alongside them. We developed in-house models in Python that take a full film or episode and break it into scenes and moments, find and identify the characters on screen, describe what is happening in the picture and the sound, and tag the emotion of each moment. Every result is tied to a timecode, so researchers can line audience reactions up against exactly what was on screen.",
    "points": [
      "Led and supervised the engineers building the video analysis.",
      "Built in-house Python models that split long-form video into scenes and moments.",
      "Used face detection to find and name the characters in each scene.",
      "Generated picture, sound and emotion descriptions for every moment, each tied to a timecode.",
      "Made the results searchable by storyline, scene and moment for research teams."
    ],
    "tags": [
      "Python",
      "Machine learning",
      "Computer vision",
      "Face detection",
      "Video analysis"
    ],
    "capture": {
      "key": "pilotly",
      "devices": [
        "desktop",
        "tablet",
        "phone"
      ]
    },
    "colour": {
      "stage": "#17171A",
      "on": "#FFFFFF",
      "page": "#F6F4EF"
    },
    "featured": true,
    "wide": false
  },
  {
    "slug": "entrecore",
    "title": "Entrecore",
    "period": "2025",
    "role": "Engineering lead and systems architect",
    "url": "https://entrecore.com",
    "line": "Organised intelligence for business leaders.",
    "summary": "Turns a company’s scattered information into structured, decision-ready intelligence. I set the technical direction across the interface, the services, the data processing and the PostgreSQL layer, and shaped how it ships in containers on Azure.",
    "stack": "Next.js, Node.js, Python, PostgreSQL, Azure, Docker.",
    "overview": "Entrecore helps leadership teams turn fragmented business information into structured, decision-ready intelligence. Rather than leaving important context scattered across tools and documents, the platform creates a clearer system for organising knowledge and bringing relevant information into view.",
    "part": "As engineering lead and systems architect, I defined the technical direction across the product interface, application services, data-processing work and relational data layer. I also shaped the containerised delivery approach used to run the platform in Microsoft Azure environments.",
    "points": [
      "Defined clear boundaries between the product interface, the APIs and the data-processing services.",
      "Designed the PostgreSQL-backed foundation for structured business information.",
      "Established Docker-based delivery for services running in Microsoft Azure."
    ],
    "tags": [
      "Next.js",
      "Node.js",
      "Python",
      "PostgreSQL",
      "Azure",
      "Docker"
    ],
    "capture": {
      "key": "entrecore",
      "devices": [
        "desktop",
        "tablet",
        "phone"
      ]
    },
    "colour": {
      "stage": "#2147E5",
      "on": "#FFFFFF"
    },
    "featured": true,
    "wide": false
  },
  {
    "slug": "flamepay",
    "title": "FlamePay",
    "period": "2026",
    "role": "Technical founder",
    "url": "https://flamepay.netlify.app",
    "line": "Prepaid cooking gas for Nigerian households and verified partner stations.",
    "summary": "Prepaid cooking gas for Nigerian households: pay for a refill ahead of time, then redeem it at a verified partner station. I shaped the product rules and built the system, from the customer and station apps to the admin, the payments and the ledger every transaction is recorded in.",
    "stack": "React Native, Expo, Next.js, FastAPI, PostgreSQL, Redis, Celery, Docker, Paystack.",
    "overview": "FlamePay is a mobile-first LPG prepayment and redemption platform. Station Lock lets a customer buy a fixed gas quantity at one chosen station for a clear 10-day window, while Flexible Naira keeps the value in naira until the customer picks an available station at redemption. Customer, station and administrative products share one traceable operational system.",
    "part": "I shaped FlamePay from product rules and interaction design through system architecture and implementation. The work spans React Native and Expo applications for customers and station teams, Next.js public and administrative surfaces, FastAPI services, a PostgreSQL source-of-truth ledger, Celery and Redis background processing, Paystack payment flows and a containerised deployment foundation.",
    "points": [
      "Built the customer and station journeys for sign-in, Station Lock, Flexible Naira, vouchers, partial redemption and transaction records.",
      "Designed traceable payment, ledger, settlement, notification and administrative workflows, with idempotent value-changing operations.",
      "Delivered the public website on Netlify and a Docker-based deployment foundation for the API, worker, scheduler, PostgreSQL and Redis."
    ],
    "tags": [
      "React Native",
      "Expo",
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Redis",
      "Celery",
      "Docker",
      "Paystack",
      "Playwright"
    ],
    "capture": {
      "key": "flamepay",
      "devices": [
        "desktop",
        "tablet",
        "phone"
      ]
    },
    "colour": {
      "stage": "#F1E4CB",
      "on": "#0E0E0C"
    },
    "featured": false,
    "wide": true
  },
  {
    "slug": "yacht-crew-center",
    "title": "Yacht Crew Center",
    "period": "2025",
    "role": "Engineering lead",
    "url": "https://yachtcrewcenter.com",
    "line": "Maritime crew management, recruitment and compliance.",
    "summary": "Crew discovery, recruitment, certification records and maritime compliance in one product. I led delivery across the responsive product and the services behind recruitment and compliance.",
    "stack": "Next.js, Node.js, Python, PostgreSQL, Azure.",
    "overview": "Yacht Crew Center combines crew discovery, recruitment information, certification records and maritime compliance in a mobile-ready product. It gives crew members and the teams hiring them a shared place to manage the information that decides whether someone is ready for a role.",
    "part": "I led the engineering delivery across the responsive product experience and the services supporting recruitment and compliance. The work focused on keeping detailed crew and certification information usable, maintaining clear workflow states, and establishing a platform structure that could grow with new operational requirements.",
    "points": [
      "Connected crew discovery and recruitment workflows in one responsive experience.",
      "Structured certification records and maritime compliance information for practical review.",
      "Guided implementation decisions across the frontend, the services and the PostgreSQL data layer."
    ],
    "tags": [
      "Next.js",
      "Node.js",
      "Python",
      "PostgreSQL",
      "Azure"
    ],
    "capture": {
      "key": "ycc",
      "devices": [
        "desktop",
        "tablet",
        "phone"
      ]
    },
    "colour": {
      "stage": "#06111F",
      "on": "#FFFFFF"
    },
    "featured": false,
    "wide": false
  },
  {
    "slug": "skybod-carepass",
    "title": "Skybod CarePass",
    "period": "2026",
    "role": "Product architecture and full-stack engineering",
    "url": "https://skybodcarepass.com",
    "line": "Compliance and jobs marketplace for the UK care industry.",
    "summary": "Job discovery and workforce compliance in one product for the UK care industry. I led the product architecture and the full-stack build, from carer profiles and verification states to the provider side.",
    "stack": "Next.js, NestJS, TypeScript, MongoDB, Docker.",
    "overview": "Skybod CarePass brings job discovery and workforce compliance into one product for the UK care industry. Care professionals keep the information that shows they are ready for work, while providers find suitable people and review the records behind a hiring decision.",
    "part": "I led the product architecture and full-stack implementation, turning separate job and compliance requirements into a coherent set of user journeys. The work covered the web experience, service boundaries, document and verification states, data modelling and a containerised development and delivery workflow.",
    "points": [
      "Structured carer profiles, compliance records and verification states around real product workflows.",
      "Connected provider discovery and care-professional job journeys in one platform.",
      "Built the frontend and backend foundations and containerised the services with Docker."
    ],
    "tags": [
      "Next.js",
      "NestJS",
      "TypeScript",
      "MongoDB",
      "Docker"
    ],
    "capture": {
      "key": "skybod",
      "devices": [
        "desktop",
        "tablet",
        "phone"
      ]
    },
    "colour": {
      "stage": "#2E7D32",
      "on": "#FFFFFF"
    },
    "featured": false,
    "wide": false
  },
  {
    "slug": "naijagrocer",
    "title": "NaijaGrocer",
    "period": "2025",
    "role": "Product engineering and technical delivery",
    "url": "https://naijagrocer.com",
    "line": "Food packs on subscription and grocery delivery across Nigeria.",
    "summary": "Recurring household food shopping as a service: curated food packs, subscriptions, wallet instalments and scheduled delivery. I built the product experience and connected payments, stock and delivery behind it.",
    "stack": "Next.js, NestJS, TypeScript, PostgreSQL, Paystack.",
    "overview": "NaijaGrocer turns recurring household food shopping into a more manageable digital service. Customers choose curated food packs, subscribe to repeat orders, spread payments through wallet instalments and arrange delivery without losing sight of the order or the payment.",
    "part": "I worked across product engineering and technical delivery, translating a multi-part commercial model into clear customer and operational flows. The implementation connects subscriptions, wallets, referrals, payments, stock and delivery scheduling while keeping the buying experience understandable on small screens.",
    "points": [
      "Implemented the food-pack, subscription, wallet-instalment and referral journeys.",
      "Integrated Paystack and handled the payment states around customer orders.",
      "Connected inventory and delivery scheduling to the customer-facing flow."
    ],
    "tags": [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Paystack"
    ],
    "capture": {
      "key": "naijagrocer",
      "devices": [
        "desktop"
      ]
    },
    "colour": {
      "stage": "#DE8A35",
      "on": "#0E0E0C"
    },
    "featured": false,
    "wide": true
  },
  {
    "slug": "credway",
    "title": "Credway",
    "period": "2026",
    "role": "Product design and frontend engineering",
    "url": "https://credway.com.ng",
    "line": "Website for a Nigerian moving and storage company.",
    "summary": "A website that explains a trust-dependent service without burying visitors in logistics language. I designed it and built it, from the information architecture to delivery on Netlify.",
    "stack": "Next.js, React, TypeScript, Tailwind CSS, Netlify.",
    "overview": "Credway needed a website that could explain a trust-dependent service plainly. The finished experience gives moving, storage and related services a clear hierarchy, reinforces the company’s local positioning and service commitments, and keeps a direct enquiry path close to every decision.",
    "part": "I shaped the experience from information architecture through frontend delivery. That included defining reusable page patterns, balancing photography with concise service content, building the responsive implementation and preparing the site for fast, dependable static delivery on Netlify.",
    "points": [
      "Translated the service catalogue into a clear navigation and page hierarchy.",
      "Built reusable responsive sections instead of one-off landing-page blocks.",
      "Created focused enquiry journeys and prepared the production delivery setup."
    ],
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Netlify"
    ],
    "capture": {
      "key": "credway",
      "devices": [
        "desktop",
        "tablet",
        "phone"
      ]
    },
    "colour": {
      "stage": "#0A3FD6",
      "on": "#FFFFFF"
    },
    "featured": false,
    "wide": false
  },
  {
    "slug": "yoris-africa",
    "title": "Yoris Africa",
    "period": "2024",
    "role": "Software engineering lead",
    "url": "https://yoris.africa",
    "line": "Digital product platform for a logistics company.",
    "summary": "The platform behind a logistics business. I built TypeScript APIs serving more than 50,000 requests a day, introduced RabbitMQ-based services, rebuilt the admin in React and made deployments repeatable with Docker.",
    "stack": "React, TypeScript, Node.js, MongoDB, RabbitMQ, Docker.",
    "overview": "Yoris Africa’s digital platform supports the operational activity behind a logistics business. It combines customer-facing and administrative capabilities with the APIs and asynchronous services needed to keep high-volume requests and internal workflows moving reliably.",
    "part": "I worked across backend systems, internal product tooling and technical delivery. I built TypeScript APIs serving more than 50,000 daily requests, introduced RabbitMQ-based service workflows, rebuilt key parts of the React administration experience, and used Docker to make deployments faster and more repeatable.",
    "points": [
      "Built and maintained TypeScript APIs handling more than 50,000 daily requests.",
      "Introduced RabbitMQ-based services for asynchronous operational workflows.",
      "Improved the React administration product and containerised delivery with Docker."
    ],
    "tags": [
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "RabbitMQ",
      "Docker"
    ],
    "capture": {
      "key": "yoris",
      "devices": [
        "desktop",
        "tablet"
      ]
    },
    "colour": {
      "stage": "#62A8C0",
      "on": "#0E0E0C"
    },
    "featured": false,
    "wide": false
  }
];

export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug);

export type Experience = {
  company: string;
  mode: string;
  role: string;
  period: string;
  /** A file in public/images/v3 named logo-<logo>.jpg, 'emblem' for the CodeHermit mark, or null for none. */
  logo: string | null;
  summary: string;
};

export const experiences: Experience[] = [
  {
    "company": "Techsense Developers",
    "mode": "part-time",
    "role": "Head of Engineering",
    "period": "Nov 2025 to now",
    "logo": "techsense",
    "summary": "Lead the engineering team, set technical direction, oversee scalable frontend and backend systems, and establish practical standards for code review, documentation, CI/CD, release quality and technical debt."
  },
  {
    "company": "NotJustEvent",
    "mode": "Lagos",
    "role": "Co-founder & CTO",
    "period": "Jul 2023 to now",
    "logo": "notjustevent",
    "summary": "Co-founded NotJustEvent and own all of its technology: I designed and built the mobile app, the web app, the backend and the infrastructure, set the technical direction, and lead a five-person engineering team serving more than 10,000 active users."
  },
  {
    "company": "CodeHermit",
    "mode": "independent",
    "role": "Founder",
    "period": "Jan 2023 to now",
    "logo": "emblem",
    "summary": "Write and make short videos about code, AI and how computers work, and built the software behind the studio: it scripts, renders, schedules and posts every video, and reads back how each one did."
  },
  {
    "company": "LogRocket",
    "mode": "part-time",
    "role": "Content advisory board member",
    "period": "Jan 2022 to now",
    "logo": "logrocket",
    "summary": "Review developer-focused articles and videos, give actionable technical feedback, and contribute industry insight to editorial strategy and content direction."
  },
  {
    "company": "Punch Group",
    "mode": "Miami",
    "role": "Software engineering lead",
    "period": "Jan to Jul 2025",
    "logo": "punch",
    "summary": "Led cross-functional technical execution from solution design through delivery, improved production features, reviewed architecture and code, and worked with product and design to strengthen maintainability and release quality."
  },
  {
    "company": "Yoris Africa",
    "mode": "remote",
    "role": "Software engineering lead",
    "period": "Jan 2023 to Jan 2025",
    "logo": "yoris",
    "summary": "Built TypeScript APIs serving more than 50,000 daily requests, designed RabbitMQ-based services, improved the React administration experience, and reduced deployment time through Docker-based delivery."
  },
  {
    "company": "STLEMLab NG",
    "mode": "Kano",
    "role": "Full-stack web developer",
    "period": "Oct 2021 to Dec 2022",
    "logo": "stemlab",
    "summary": "Led client web products from requirements through launch using React and Node.js, mentored junior developers, and introduced ESLint and pull-request review workflows."
  },
  {
    "company": "Freelance",
    "mode": "Upwork and direct clients",
    "role": "Web developer",
    "period": "Jul 2017 to Oct 2021",
    "logo": null,
    "summary": "Built customer-facing websites and web applications, worked directly with clients from requirements through revisions, and delivered complete solutions using HTML, CSS, Bootstrap and JavaScript."
  }
];

export const teams = [
  {
    "logo": "notjustevent",
    "name": "NotJustEvent"
  },
  {
    "logo": "techsense",
    "name": "Techsense Developers"
  },
  {
    "logo": "punch",
    "name": "Punch Group"
  },
  {
    "logo": "yoris",
    "name": "Yoris Africa"
  },
  {
    "logo": "logrocket",
    "name": "LogRocket"
  },
  {
    "logo": "stemlab",
    "name": "STLEMLab"
  }
];

export const skills = [
  {
    "area": "Engineering leadership",
    "items": "Technical direction, software architecture, team mentoring, architecture and code reviews, technical debt, product development"
  },
  {
    "area": "Languages",
    "items": "TypeScript, JavaScript, Python, SQL, PHP"
  },
  {
    "area": "Backend and frontend",
    "items": "Node.js, Express.js, NestJS, FastAPI, Django, Laravel, React, Next.js, React Native, Angular, Vue"
  },
  {
    "area": "Architecture and data",
    "items": "Microservices, event-driven systems, REST APIs, monorepos, RabbitMQ, Redis, PostgreSQL, MongoDB"
  },
  {
    "area": "Infrastructure and delivery",
    "items": "Docker, GitHub Actions, CI/CD, Linux, AWS, Azure"
  },
  {
    "area": "Integrations and AI",
    "items": "Stripe, Paystack, third-party APIs, LLM evaluation, agent-based code search"
  }
];

export const education = [
  { year: '2019', line: 'Bachelor’s degree in Computer Science, Federal University Otuoke, Nigeria.' },
];

export const openSource = [
  {
    name: 'Linqsy',
    href: profile.github,
    line: 'File sharing over your local network. Start it from the command line, and nearby devices join in a browser with a QR code or a link.',
    stack: 'TypeScript, Node.js, Fastify, WebSockets, React. Published on npm.',
  },
  {
    name: 'BriefProbe',
    href: profile.github,
    line: 'Research tooling that finds contradictions, missing decisions and already-settled decisions in a software brief, and checks its claims against the codebase.',
    stack: 'Python, LLM evaluation, agent-based code search.',
  },
];

/** Where CodeHermit, the content studio, publishes. */
export const channels = [
  {
    "name": "YouTube",
    "href": "https://www.youtube.com/@iamcodehermit",
    "note": "Short explainers and longer walk-throughs"
  },
  {
    "name": "Instagram",
    "href": "https://www.instagram.com/iamcodehermit",
    "note": "Reels about code, AI and computers"
  },
  {
    "name": "X",
    "href": "https://x.com/iamcodehermit",
    "note": "Quick notes and updates"
  },
  {
    "name": "DEV",
    "href": "https://dev.to/codehermit",
    "note": "Articles and longer write-ups"
  },
  {
    "name": "Facebook",
    "href": "https://www.facebook.com/iamcodehermit",
    "note": "Videos and posts from the studio"
  }
];

export const navigation = [
  { label: 'Work', href: '/work/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];
