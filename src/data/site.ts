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
  /** The rules of the product that were mine to decide, each with its reason. Shown only when present. */
  decisions?: { title: string; text: string }[];
  /** Where the product's mobile app can be downloaded. Shown only when present. */
  apps?: { store: string; href: string }[];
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
    "apps": [
      {
        "store": "App Store",
        "href": "https://apps.apple.com/ng/app/notjustevent/id6670502526"
      },
      {
        "store": "Google Play",
        "href": "https://play.google.com/store/apps/details?id=com.notjustevent.app"
      }
    ],
    "line": "Tickets for events, and the vendors to pull them off.",
    "summary": "Event tickets and a marketplace for event vendors, with more than 10,000 active users. I designed and built all of it: the mobile app, the web app, the backend and the infrastructure on Azure. I lead the five engineers who carry it forward.",
    "stack": "Next.js, Node.js, TypeScript, MongoDB, Azure, Docker. Payments with Stripe and Paystack.",
    "overview": "NotJustEvent is where an event comes together. Organisers create events, sell tickets and hire the caterers, DJs and decorators to pull them off. Vendors pitch a price for a job and are paid through escrow. Anyone can find an event and buy a ticket, on the web or in the mobile app.",
    "part": "I am a co-founder of NotJustEvent and its chief technology officer. I designed and built the entire product: the mobile app, the web app, the backend services and the infrastructure behind them, and I now lead the engineering team that carries it forward. That covers event creation and ticketing, Stripe and Paystack payments, promo codes, API design, code review and every technical decision behind a product used by more than 10,000 active users.",
    "points": [
      "Co-founded the company and lead its technology as CTO.",
      "Designed and built the whole product: the mobile app, the web app, the backend and the infrastructure.",
      "Built ticketing end to end, from checkout to the QR code scanned at the door.",
      "Built the vendor marketplace: organisers post a job, vendors pitch a price, and the payment is held in escrow.",
      "Integrated Stripe and Paystack, and set up the infrastructure on Azure with Docker.",
      "Lead a five-person engineering team."
    ],
    "decisions": [
      {
        "title": "A ticket opens without signal.",
        "text": "The ticket lives on the phone and opens with no network, so nobody is held at the door waiting for a page to load."
      },
      {
        "title": "You can buy without an account.",
        "text": "Tickets are emailed to the buyer. Someone who bought as a guest and lost the email enters the address again and gets their upcoming tickets back."
      },
      {
        "title": "A vendor is paid in two parts.",
        "text": "The upfront share the vendor asked for reaches their wallet as soon as they are hired. The rest is held until the organiser confirms the job with a code, and is released by itself 72 hours after the job’s last day if nobody opens a dispute."
      },
      {
        "title": "Free events go live at once; paid ones are checked.",
        "text": "A free event is listed the moment it is published. A paid event is reviewed first, usually within a day, and its organiser has to verify their identity before taking money."
      }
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
    "line": "Turns a company’s messy data into answers it can trust.",
    "summary": "Entrecore reads a company’s documents, connects its systems and cleans its records, so its people and its AI tools work from data they can trust. I set the technical direction across the interface, the services, the data processing and the PostgreSQL layer, and decided how it ships: in containers, on Azure.",
    "stack": "Next.js, Node.js, Python, PostgreSQL, Azure, Docker.",
    "overview": "Entrecore reads a company’s documents, connects its systems and cleans its records, so that its people and its AI tools work from data they can trust. It runs inside the company’s own environment, and anything it is not sure about goes to a person.",
    "part": "As engineering lead and systems architect, I set the technical direction for the interface, the application services, the data processing and the relational data layer. I also decided how it is packaged and run: in containers, on Microsoft Azure.",
    "points": [
      "Split the system into three parts with clear edges: the interface, the APIs and the data processing.",
      "Designed the PostgreSQL data layer the structured information lives in.",
      "Set up Docker-based delivery for the services running on Microsoft Azure."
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
    "overview": "FlamePay lets a household pay for cooking gas ahead of time and collect it later. Station Lock buys a fixed quantity at one chosen station, held for 10 days. Flexible Naira keeps the value in naira until the customer picks a station when collecting. The customer app, the station app and the admin run on one system, where every payment and every redemption can be traced.",
    "part": "I shaped FlamePay from the product rules and the screens through to the architecture and the code. That means React Native and Expo apps for customers and station staff, a Next.js public site and admin, FastAPI services, a PostgreSQL ledger that is the single source of truth, Celery and Redis for background work, Paystack payments, and Docker for deployment.",
    "points": [
      "Built the customer and station journeys for sign-in, Station Lock, Flexible Naira, vouchers, partial redemption and transaction records.",
      "Designed the payment, ledger, settlement and notification flows so each one can be traced, and made every operation that moves value safe to repeat.",
      "Put the public website on Netlify, and packaged the API, the worker, the scheduler, PostgreSQL and Redis with Docker for deployment."
    ],
    "decisions": [
      {
        "title": "Two balances, because households decide in two ways.",
        "text": "Some already know the station they trust. Others need to keep their options open until the day of the refill. So Station Lock holds kilogrammes at one station and Flexible Naira holds naira, and the two are never blended into one vague balance."
      },
      {
        "title": "A price rise does not shrink what you bought.",
        "text": "A Station Lock voucher records a quantity of gas, not a naira amount. If the station’s price goes up inside the 10 days, the customer still collects the kilogrammes on the voucher."
      },
      {
        "title": "Value moves only when gas is dispensed.",
        "text": "The customer’s balance goes down, and the station is credited, only after the attendant confirms the refill. A refill that fails for any reason, from no gas to a dropped network, leaves the customer’s value where it was."
      },
      {
        "title": "The ledger is the truth, not the notification.",
        "text": "A notification that fails to send never cancels a payment that succeeded. Every change of value carries a reference the customer, the station and support can all look up."
      },
      {
        "title": "Unused gas is not forfeited at 10 days.",
        "text": "When a Station Lock voucher expires, what was paid for the unused gas moves to Flexible Naira, to be spent at any partner station. Only the service fee stays spent."
      }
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
    "line": "One platform for yacht crew, vessels, owners and marine businesses.",
    "summary": "A platform that connects yacht crew, vessels, owners and marine businesses: finding crew, hiring, certification records and compliance in one place. I led the engineering across the product and the services behind recruitment and compliance.",
    "stack": "Next.js, Node.js, Python, PostgreSQL, Azure.",
    "overview": "Yacht Crew Center connects yacht crew, vessels, owners and marine businesses. Crew keep a verified profile and their certification records there, and the people hiring them can see whether someone is ready for a role, on a phone as easily as at a desk.",
    "part": "I led the engineering across the responsive product and the services behind recruitment and compliance, and guided the decisions on the frontend, the services and the PostgreSQL data layer.",
    "points": [
      "Joined finding crew and hiring them into one flow that works on any screen.",
      "Organised certification and compliance records so a reviewer can check them quickly.",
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
    "summary": "A jobs and compliance marketplace for UK care. Carers submit their documents once and get verified; care providers post shifts and hire from people already cleared. I led the product architecture and built it end to end.",
    "stack": "Next.js, NestJS, TypeScript, MongoDB, Docker.",
    "overview": "Skybod CarePass puts finding care work, and proving you are cleared to do it, in one product. Carers submit their documents once, get verified, and can then take shifts without repeating the paperwork. Care providers post shifts, see who applies, and hire from carers whose compliance has already been checked.",
    "part": "I led the product architecture and built it end to end: the web app, the services, the states a document and a verification move through, the data model, and Docker for development and delivery.",
    "points": [
      "Modelled carer profiles, compliance records and each step of verification.",
      "Built both sides: providers finding carers, and carers finding work.",
      "Built the frontend and the backend, and packaged the services with Docker."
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
    "summary": "Food packs and groceries delivered across Nigeria, with subscriptions and payment in instalments. I built the product, and connected payments, stock and delivery behind it.",
    "stack": "Next.js, NestJS, TypeScript, PostgreSQL, Paystack.",
    "overview": "NaijaGrocer sells ready-made food packs and groceries across Nigeria. Customers pick a pack, subscribe to have it again, spread the cost through wallet instalments and book delivery, and can always see where the order and the payment stand.",
    "part": "I built the customer side and the operations behind it: subscriptions, wallets, referrals, payments, stock and delivery scheduling, all of it usable on a small phone screen.",
    "points": [
      "Built the food-pack, subscription, wallet-instalment and referral flows.",
      "Integrated Paystack and handled every state a payment for an order can be in.",
      "Connected stock and delivery scheduling to what the customer sees."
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
    "summary": "The website for a moving company in Onitsha and Asaba. People are handing over everything they own, so the site has to earn trust quickly: what the service is, where it runs, and that the price is agreed before loading. I designed it and built it.",
    "stack": "Next.js, React, TypeScript, Tailwind CSS, Netlify.",
    "overview": "Credway moves homes and offices, hires out trucks and stores belongings, from Onitsha and Asaba to anywhere in Nigeria. Its website had to say that plainly, show where the company works and what it promises, and keep a way to ask for a quote close at hand on every page.",
    "part": "I did it from the page structure through to the frontend: a small set of page patterns reused across the site, photography balanced with short service copy, a responsive build, and static delivery on Netlify so it loads fast.",
    "points": [
      "Turned the list of services into a clear menu and page structure.",
      "Built reusable responsive sections instead of one-off landing-page blocks.",
      "Made asking for a quote short and direct, and set up the production deployment."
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
    "line": "Payments, logistics and shopping in one app.",
    "summary": "An app that puts payments, logistics and shopping in one place. I built TypeScript APIs serving more than 50,000 requests a day, introduced RabbitMQ-based services, rebuilt the admin in React and made deployments repeatable with Docker.",
    "stack": "React, TypeScript, Node.js, MongoDB, RabbitMQ, Docker.",
    "overview": "Yoris puts payments, logistics, shopping and social connection in one app. Behind it sit the APIs and the background services that keep a high volume of requests, and the company’s own internal work, moving.",
    "part": "I worked on the backend, the internal tools and how the product ships. I built TypeScript APIs serving more than 50,000 daily requests, introduced RabbitMQ-based service workflows, rebuilt key parts of the React administration experience, and used Docker to make deployments faster and more repeatable.",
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
  },
  {
    "slug": "true-believer-strategy",
    "title": "True Believer Strategy",
    "period": "2026",
    "role": "Frontend engineering",
    "url": "https://truebelieverstrategy.netlify.app",
    "line": "Website for a New Jersey advisory firm that works between life science companies and grassroots nonprofits.",
    "summary": "The website for a New Jersey firm, rooted in the sickle cell community, that helps life science companies and grassroots nonprofits work together. It has two kinds of reader, a company with money to give and a nonprofit that needs it, so each gets a path of its own. I built it in Next.js.",
    "stack": "Next.js, React, Tailwind CSS, Netlify.",
    "overview": "True Believer Strategy advises life science companies that want to fund community health work, and the grassroots nonprofits that do that work. The firm grew out of its founder’s experience of sickle cell disease, and its promise is that patients and caregivers check a strategy before it goes public. The website has to explain that to two different readers, sponsors and nonprofits, without making either read the other’s pitch.",
    "part": "I built the site in Next.js: eleven pages, with separate paths for sponsors and nonprofits, the firm’s six advisory boards, its services in two tracks, its events, and a contact form. Each section comes into view as the page scrolls.",
    "points": [
      "Gave sponsors and nonprofits their own path from the home page, each ending on a page written for them.",
      "Built the services page in two tracks, corporate and nonprofit, with the same tiers in each.",
      "Built the contact form, which asks whether the sender is a company, a nonprofit or a patient, beside a link to book a call.",
      "Deployed the site on Netlify."
    ],
    "tags": [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Netlify"
    ],
    "capture": {
      "key": "truebeliever",
      "devices": [
        "desktop",
        "tablet",
        "phone"
      ]
    },
    "colour": {
      "stage": "#781C34",
      "on": "#FFFFFF"
    },
    "featured": false,
    "wide": true
  }
];

/** How many projects there are, as a word ("ten"), so no page has to be edited when one is added. */
export const projectCount =
  ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'][projects.length] ?? String(projects.length);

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
    "summary": "Lead the engineering team and set its technical direction across frontend, backend and infrastructure. Put the working standards in place: code review, documentation, CI/CD, how a release is checked, and how technical debt gets paid down."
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
    "summary": "Review developer articles and videos for technical accuracy before they are published, and advise the editorial team on what developers need covered."
  },
  {
    "company": "Punch Group",
    "mode": "Miami",
    "role": "Software engineering lead",
    "period": "Jan to Jul 2025",
    "logo": "punch",
    "summary": "Led the engineers building video analysis for Pilotly, an audience-research platform for studios and streamers, and built alongside them: in-house Python models that break a film into scenes, identify the characters on screen and tag the emotion of each moment."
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
    href: 'https://github.com/NnakwueKenny/linqsy',
    line: 'File sharing over your local network. Start it from the command line, and nearby devices join in a browser with a QR code or a link.',
    stack: 'TypeScript, Node.js, Fastify, WebSockets, React. Published on npm.',
  },
  {
    name: 'BriefProbe',
    href: 'https://github.com/NnakwueKenny/briefprobe',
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
