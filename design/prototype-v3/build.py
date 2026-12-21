#!/usr/bin/env python3
"""Builds the prototype's index.html from the portfolio's content. Run: python3 build.py

The pictures are not copied here; the page reads them from public/images/v3, two folders up.
"""
import html, os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'index.html')
IMG = '../../public/images/v3/'
CV = 'https://codehermit.netlify.app/Kenechukwu_Nnakwue_CV_2026.pdf'
GITHUB = 'https://github.com/NnakwueKenny'
LINKEDIN = 'https://www.linkedin.com/in/kenechukwu-nnakwue-a854081b5'

def ic(path, box='0 0 12 12', cls='ic'):
    return f'<svg class="{cls}" viewBox="{box}" aria-hidden="true"><path d="{path}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'

NE = ic('M3.2 8.8 8.8 3.2M4.4 3.2h4.4v4.4')
RIGHT = ic('M1.5 6h9M7 2.5 10.5 6 7 9.5')
LEFT = ic('M10.5 6h-9M5 2.5 1.5 6 5 9.5')
DOWN = '<i class="tip" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M8 3v9M4 8.5 8 12l4-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></i>'
GO = '<i class="tip" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3 8h9M8.5 4 12 8l-3.5 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></i>'

PROJECTS = [
    dict(slug='notjustevent', img='nje', title='NotJustEvent', year='2023 to now', role='Co-founder &amp; CTO', url='https://notjustevent.com',
         c='#B51749', on='#FFFFFF', dev='desktop',
         line='An all-in-one event management and ticketing platform.',
         did='An event and ticketing platform with more than 10,000 active users. I designed and built all of it: the mobile app, the web app, the backend and the infrastructure on Azure. I lead the five engineers who carry it forward.',
         stack='Next.js, Node.js, TypeScript, MongoDB, Azure, Docker. Payments with Stripe and Paystack.',
         overview='NotJustEvent gives organisers one place to create events, sell and validate tickets, manage promotions and follow payment activity. Attendees discover events and buy tickets on the web or in the mobile app, through a purchase journey they can depend on.',
         part='I am a co-founder of NotJustEvent and its chief technology officer. I designed and built the entire product: the mobile app, the web app, the backend services and the infrastructure behind them, and I now lead the engineering team that carries it forward. That covers event creation and ticketing, Stripe and Paystack payments, promo codes, API design, code review and every technical decision behind a product used by more than 10,000 active users.',
         points=['Co-founded the company and lead its technology as CTO.', 'Designed and built the whole product: the mobile app, the web app, the backend and the infrastructure.', 'Set up the infrastructure on Azure, with Docker in the delivery workflow.', 'Integrated Stripe and Paystack across the ticket-purchase lifecycle.', 'Lead a five-person engineering team.'],
         tags=['Next.js', 'Node.js', 'TypeScript', 'MongoDB', 'Azure', 'Docker']),
    dict(slug='pilotly', img='pilotly', title='Pilotly', year='2025', role='Engineering lead, video analysis', url='https://www.pilot.ly',
         c='#17171A', on='#FFFFFF', paper='#F6F4EF', dev='desktop',
         line='Audience research for studios and streamers, with in-house models that break video into scenes, characters and moments.',
         did='Audience research for studios and streamers. I led the engineers behind its video analysis and built alongside them: in-house Python models that break a film into scenes, name the characters on screen and tag the emotion of each moment, all tied to a timecode.',
         stack='Python, machine learning, computer vision. The frame shows Pilotly’s public site; my work sits behind it.',
         overview='Pilotly is a creative research company for the businesses that make content: studios, streamers, networks, publishers and brands. Before a film, series, trailer, game or podcast is released, Pilotly shows it to real audiences in more than 30 markets and measures how they react, moment by moment. Clients include Netflix, Amazon Studios, Apple TV+, Paramount+, Sony and Warner Bros. Discovery.',
         part='Through Punch Group, I led and supervised the engineers working on Pilotly’s video analysis, and built alongside them. We developed in-house models in Python that take a full film or episode and break it into scenes and moments, find and identify the characters on screen, describe what is happening in the picture and the sound, and tag the emotion of each moment. Every result is tied to a timecode, so researchers can line audience reactions up against exactly what was on screen.',
         points=['Led and supervised the engineers building the video analysis.', 'Built in-house Python models that split long-form video into scenes and moments.', 'Used face detection to find and name the characters in each scene.', 'Generated picture, sound and emotion descriptions for every moment, each tied to a timecode.', 'Made the results searchable by storyline, scene and moment for research teams.'],
         tags=['Python', 'Machine learning', 'Computer vision', 'Face detection', 'Video analysis']),
    dict(slug='entrecore', img='entrecore', title='Entrecore', year='2025', role='Engineering lead and systems architect', url='https://entrecore.com',
         c='#2147E5', on='#FFFFFF', dev='phone',
         line='Organised intelligence for business leaders.',
         did='Turns a company’s scattered information into structured, decision-ready intelligence. I set the technical direction across the interface, the services, the data processing and the PostgreSQL layer, and shaped how it ships in containers on Azure.',
         stack='Next.js, Node.js, Python, PostgreSQL, Azure, Docker.',
         overview='Entrecore helps leadership teams turn fragmented business information into structured, decision-ready intelligence. Rather than leaving important context scattered across tools and documents, the platform creates a clearer system for organising knowledge and bringing relevant information into view.',
         part='As engineering lead and systems architect, I defined the technical direction across the product interface, application services, data-processing work and relational data layer. I also shaped the containerised delivery approach used to run the platform in Microsoft Azure environments.',
         points=['Defined clear boundaries between the product interface, the APIs and the data-processing services.', 'Designed the PostgreSQL-backed foundation for structured business information.', 'Established Docker-based delivery for services running in Microsoft Azure.'],
         tags=['Next.js', 'Node.js', 'Python', 'PostgreSQL', 'Azure', 'Docker']),
    dict(slug='flamepay', img='flamepay', title='FlamePay', year='2026', role='Technical founder', url='https://flamepay.netlify.app',
         c='#F1E4CB', on='#0E0E0C', dev='desktop',
         line='Prepaid cooking gas for Nigerian households and verified partner stations.',
         did='Prepaid cooking gas for Nigerian households: pay for a refill ahead of time, then redeem it at a verified partner station. I shaped the product rules and built the system, from the customer and station apps to the admin, the payments and the ledger every transaction is recorded in.',
         stack='React Native, Expo, Next.js, FastAPI, PostgreSQL, Redis, Celery, Docker, Paystack.',
         overview='FlamePay is a mobile-first LPG prepayment and redemption platform. Station Lock lets a customer buy a fixed gas quantity at one chosen station for a clear 10-day window, while Flexible Naira keeps the value in naira until the customer picks an available station at redemption. Customer, station and administrative products share one traceable operational system.',
         part='I shaped FlamePay from product rules and interaction design through system architecture and implementation. The work spans React Native and Expo applications for customers and station teams, Next.js public and administrative surfaces, FastAPI services, a PostgreSQL source-of-truth ledger, Celery and Redis background processing, Paystack payment flows and a containerised deployment foundation.',
         points=['Built the customer and station journeys for sign-in, Station Lock, Flexible Naira, vouchers, partial redemption and transaction records.', 'Designed traceable payment, ledger, settlement, notification and administrative workflows, with idempotent value-changing operations.', 'Delivered the public website on Netlify and a Docker-based deployment foundation for the API, worker, scheduler, PostgreSQL and Redis.'],
         tags=['React Native', 'Expo', 'Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Redis', 'Celery', 'Docker', 'Paystack', 'Playwright']),
    dict(slug='yacht-crew-center', img='ycc', title='Yacht Crew Center', year='2025', role='Engineering lead', url='https://yachtcrewcenter.com',
         c='#06111F', on='#FFFFFF', dev='tablet',
         line='Maritime crew management, recruitment and compliance.',
         did='Crew discovery, recruitment, certification records and maritime compliance in one product. I led delivery across the responsive product and the services behind recruitment and compliance.',
         stack='Next.js, Node.js, Python, PostgreSQL, Azure.',
         overview='Yacht Crew Center combines crew discovery, recruitment information, certification records and maritime compliance in a mobile-ready product. It gives crew members and the teams hiring them a shared place to manage the information that decides whether someone is ready for a role.',
         part='I led the engineering delivery across the responsive product experience and the services supporting recruitment and compliance. The work focused on keeping detailed crew and certification information usable, maintaining clear workflow states, and establishing a platform structure that could grow with new operational requirements.',
         points=['Connected crew discovery and recruitment workflows in one responsive experience.', 'Structured certification records and maritime compliance information for practical review.', 'Guided implementation decisions across the frontend, the services and the PostgreSQL data layer.'],
         tags=['Next.js', 'Node.js', 'Python', 'PostgreSQL', 'Azure']),
    dict(slug='skybod-carepass', img='skybod', title='Skybod CarePass', year='2026', role='Product architecture and full-stack engineering', url='https://skybodcarepass.com',
         c='@skybod', on='#FFFFFF', dev='desktop',
         line='Compliance and jobs marketplace for the UK care industry.',
         did='Job discovery and workforce compliance in one product for the UK care industry. I led the product architecture and the full-stack build, from carer profiles and verification states to the provider side.',
         stack='Next.js, NestJS, TypeScript, MongoDB, Docker.',
         overview='Skybod CarePass brings job discovery and workforce compliance into one product for the UK care industry. Care professionals keep the information that shows they are ready for work, while providers find suitable people and review the records behind a hiring decision.',
         part='I led the product architecture and full-stack implementation, turning separate job and compliance requirements into a coherent set of user journeys. The work covered the web experience, service boundaries, document and verification states, data modelling and a containerised development and delivery workflow.',
         points=['Structured carer profiles, compliance records and verification states around real product workflows.', 'Connected provider discovery and care-professional job journeys in one platform.', 'Built the frontend and backend foundations and containerised the services with Docker.'],
         tags=['Next.js', 'NestJS', 'TypeScript', 'MongoDB', 'Docker']),
    dict(slug='naijagrocer', img='naijagrocer', title='NaijaGrocer', year='2025', role='Product engineering and technical delivery', url='https://naijagrocer.com',
         c='@naijagrocer', on='#FFFFFF', dev='desktop',
         line='Food packs on subscription and grocery delivery across Nigeria.',
         did='Recurring household food shopping as a service: curated food packs, subscriptions, wallet instalments and scheduled delivery. I built the product experience and connected payments, stock and delivery behind it.',
         stack='Next.js, NestJS, TypeScript, PostgreSQL, Paystack.',
         overview='NaijaGrocer turns recurring household food shopping into a more manageable digital service. Customers choose curated food packs, subscribe to repeat orders, spread payments through wallet instalments and arrange delivery without losing sight of the order or the payment.',
         part='I worked across product engineering and technical delivery, translating a multi-part commercial model into clear customer and operational flows. The implementation connects subscriptions, wallets, referrals, payments, stock and delivery scheduling while keeping the buying experience understandable on small screens.',
         points=['Implemented the food-pack, subscription, wallet-instalment and referral journeys.', 'Integrated Paystack and handled the payment states around customer orders.', 'Connected inventory and delivery scheduling to the customer-facing flow.'],
         tags=['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Paystack']),
    dict(slug='credway', img='credway', title='Credway', year='2026', role='Product design and frontend engineering', url='https://credway.com.ng',
         c='@credway', on='#FFFFFF', dev='phone',
         line='Website for a Nigerian moving and storage company.',
         did='A website that explains a trust-dependent service without burying visitors in logistics language. I designed it and built it, from the information architecture to delivery on Netlify.',
         stack='Next.js, React, TypeScript, Tailwind CSS, Netlify.',
         overview='Credway needed a website that could explain a trust-dependent service plainly. The finished experience gives moving, storage and related services a clear hierarchy, reinforces the company’s local positioning and service commitments, and keeps a direct enquiry path close to every decision.',
         part='I shaped the experience from information architecture through frontend delivery. That included defining reusable page patterns, balancing photography with concise service content, building the responsive implementation and preparing the site for fast, dependable static delivery on Netlify.',
         points=['Translated the service catalogue into a clear navigation and page hierarchy.', 'Built reusable responsive sections instead of one-off landing-page blocks.', 'Created focused enquiry journeys and prepared the production delivery setup.'],
         tags=['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Netlify']),
    dict(slug='yoris-africa', img='yoris', title='Yoris Africa', year='2024', role='Software engineering lead', url='https://yoris.africa',
         c='@yoris', on='#FFFFFF', dev='desktop',
         line='Digital product platform for a logistics company.',
         did='The platform behind a logistics business. I built TypeScript APIs serving more than 50,000 requests a day, introduced RabbitMQ-based services, rebuilt the admin in React and made deployments repeatable with Docker.',
         stack='React, TypeScript, Node.js, MongoDB, RabbitMQ, Docker.',
         overview='Yoris Africa’s digital platform supports the operational activity behind a logistics business. It combines customer-facing and administrative capabilities with the APIs and asynchronous services needed to keep high-volume requests and internal workflows moving reliably.',
         part='I worked across backend systems, internal product tooling and technical delivery. I built TypeScript APIs serving more than 50,000 daily requests, introduced RabbitMQ-based service workflows, rebuilt key parts of the React administration experience, and used Docker to make deployments faster and more repeatable.',
         points=['Built and maintained TypeScript APIs handling more than 50,000 daily requests.', 'Introduced RabbitMQ-based services for asynchronous operational workflows.', 'Improved the React administration product and containerised delivery with Docker.'],
         tags=['React', 'TypeScript', 'Node.js', 'MongoDB', 'RabbitMQ', 'Docker']),
]
COLOURS = {}
try:
    import json
    COLOURS = json.load(open(os.path.join(HERE, 'colours.json')))
except Exception:
    pass
for p in PROJECTS:
    if p['c'].startswith('@'):
        k = p['c'][1:]
        p['c'], p['on'] = COLOURS.get(k, ['#1F2430', '#FFFFFF'])[:2]
        if len(COLOURS.get(k, [])) > 2: p['paper'] = COLOURS[k][2]
DEVS = {'naijagrocer': 'desktop', 'yoris': 'desktop,tablet'}
for p in PROJECTS:
    p['devs'] = DEVS.get(p['img'], 'desktop,tablet,phone')
    p['dev'] = 'desktop'
BY = {p['slug']: p for p in PROJECTS}

EXPERIENCE = [
    ('techsense', 'Head of Engineering', 'Techsense Developers, part-time', 'Nov 2025 to now', 'Lead the engineering team, set technical direction, oversee scalable frontend and backend systems, and establish practical standards for code review, documentation, CI/CD, release quality and technical debt.'),
    ('notjustevent', 'Co-founder &amp; CTO', 'NotJustEvent, Lagos', 'Jul 2023 to now', 'Co-founded NotJustEvent and own all of its technology: I designed and built the mobile app, the web app, the backend and the infrastructure, set the technical direction, and lead a five-person engineering team serving more than 10,000 active users.'),
    ('@emblem', 'Founder', 'CodeHermit, independent', 'Jan 2023 to now', 'Write and make short videos about code, AI and how computers work, and built the software behind the studio: it scripts, renders, schedules and posts every video, and reads back how each one did.'),
    ('logrocket', 'Content advisory board member', 'LogRocket, part-time', 'Jan 2022 to now', 'Review developer-focused articles and videos, give actionable technical feedback, and contribute industry insight to editorial strategy and content direction.'),
    ('punch', 'Software engineering lead', 'Punch Group, Miami', 'Jan to Jul 2025', 'Led cross-functional technical execution from solution design through delivery, improved production features, reviewed architecture and code, and worked with product and design to strengthen maintainability and release quality.'),
    ('yoris', 'Software engineering lead', 'Yoris Africa, remote', 'Jan 2023 to Jan 2025', 'Built TypeScript APIs serving more than 50,000 daily requests, designed RabbitMQ-based services, improved the React administration experience, and reduced deployment time through Docker-based delivery.'),
    ('stemlab', 'Full-stack web developer', 'STLEMLab NG, Kano', 'Oct 2021 to Dec 2022', 'Led client web products from requirements through launch using React and Node.js, mentored junior developers, and introduced ESLint and pull-request review workflows.'),
    ('', 'Web developer', 'Freelance, Upwork and direct clients', 'Jul 2017 to Oct 2021', 'Built customer-facing websites and web applications, worked directly with clients from requirements through revisions, and delivered complete solutions using HTML, CSS, Bootstrap and JavaScript.'),
]
SKILLS = [
    ('Engineering leadership', 'Technical direction, software architecture, team mentoring, architecture and code reviews, technical debt, product development'),
    ('Languages', 'TypeScript, JavaScript, Python, SQL, PHP'),
    ('Backend and frontend', 'Node.js, Express.js, NestJS, FastAPI, Django, Laravel, React, Next.js, React Native, Angular, Vue'),
    ('Architecture and data', 'Microservices, event-driven systems, REST APIs, monorepos, RabbitMQ, Redis, PostgreSQL, MongoDB'),
    ('Infrastructure and delivery', 'Docker, GitHub Actions, CI/CD, Linux, AWS, Azure'),
    ('Integrations and AI', 'Stripe, Paystack, third-party APIs, LLM evaluation, agent-based code search'),
]
POSTS = [
    ('16 Dec 2026', 'Node.js’s 9 December security fixes: what they need, and how to check', 'On 9 December the Node.js project released fixes for the 22, 24 and 26 release lines.', 'https://dev.to/codehermit/nodejss-9-december-security-fixes-what-they-need-and-how-to-check-122a'),
    ('11 Dec 2026', 'What a database index does, and what it costs', 'How an index turns a full table scan into a short lookup, how to check the database uses it, and what it costs on every write.', 'https://dev.to/codehermit/what-a-database-index-does-and-what-it-costs-4bfa'),
]
CHANNELS = [
    ('YouTube', 'https://www.youtube.com/@iamcodehermit', 'Short explainers and longer walk-throughs'),
    ('Instagram', 'https://www.instagram.com/iamcodehermit', 'Reels about code, AI and computers'),
    ('X', 'https://x.com/iamcodehermit', 'Quick notes and updates'),
    ('DEV', 'https://dev.to/codehermit', 'Articles and longer write-ups'),
    ('Facebook', 'https://www.facebook.com/iamcodehermit', 'Videos and posts from the studio'),
]

def host(url):
    return url.replace('https://', '').replace('www.', '').rstrip('/')

def tile(p, full=False, caption=True):
    paper = f";--paper:{p['paper']}" if p.get('paper') else ''
    cap = ''
    if caption:
        cap = f'''
      <div class="cap">
        <div class="cap-a"><h3><a href="#{p['slug']}">{p['title']}</a></h3><p>{p['role']} <span class="sep">·</span> {p['year']}</p></div>
        <p class="cap-b">{p['did']}</p>
        <div class="cap-c"><p>{p['stack']}</p><a class="go" href="#{p['slug']}">Read the case study {RIGHT}</a></div>
      </div>'''
    return f'''
    <article class="tile{' full' if full else ''} rv" data-p="{p['img']}" data-dev="{p['dev']}" data-devs="{p['devs']}" style="--c:{p['c']};--on:{p['on']}{paper}">
      <div class="stage">
        <div class="stage-top">
          <a class="url" href="{p['url']}">{host(p['url'])}{NE}</a>
          <div class="devices" role="group" aria-label="Preview size for {p['title']}"></div>
        </div>
        <div class="floor"><div class="frame"><div class="screen"><img alt="{p['title']} website" decoding="async"></div></div></div>
      </div>{cap}
    </article>'''

def case(p, nxt):
    points = ''.join(f'<li>{x}</li>' for x in p['points'])
    tags = ''.join(f'<li>{x}</li>' for x in p['tags'])
    return f'''
<section class="view" data-view="{p['slug']}" data-nav="work" hidden>
  <div class="wrap page-head">
    <a class="back ld" href="#work">{LEFT} All work</a>
    <p class="kicker ld">{p['role']} <span class="sep">·</span> {p['year']}</p>
    <h1 class="ld">{p['title']}. <span class="soft">{p['line']}</span></h1>
  </div>
  <div class="wrap">{tile(p, full=True, caption=False)}
  </div>
  <div class="wrap case">
    <div class="row rv"><h2>The product</h2><p>{p['overview']}</p></div>
    <div class="row rv"><h2>My part</h2><p>{p['part']}</p></div>
    <div class="row rv"><h2>What I did</h2><ul class="marks">{points}</ul></div>
    <div class="row rv"><h2>Built with</h2><ul class="tags">{tags}</ul></div>
    <div class="row rv"><h2>Live</h2><p><a class="ul" href="{p['url']}">{host(p['url'])}</a></p></div>
  </div>
  <div class="wrap">
    <a class="next rv" href="#{nxt['slug']}" style="--c:{nxt['c']};--on:{nxt['on']}"><span>Next project</span><b>{nxt['title']}</b>{RIGHT}</a>
  </div>
</section>'''

def exp_rows(detail):
    out = ''
    for logo, role, org, when, summary in EXPERIENCE:
        mark = '<img class="round" src="img/emblem.svg" alt="">' if logo == '@emblem' else (f'<img src="img/logo-{logo}.jpg" alt="">' if logo else '<i class="nologo" aria-hidden="true"></i>')
        extra = f'<p>{summary}</p>' if detail else ''
        out += f'<li class="rv">{mark}<div><b>{role}</b><span>{org}</span>{extra}</div><time>{when}</time></li>'
    return out

def posts():
    return ''.join(f'<a class="post" href="{u}"><time>{d}</time><span>{t}</span>{NE}</a>' for d, t, s, u in POSTS)

TEAMS = [('notjustevent', 'NotJustEvent'), ('techsense', 'Techsense Developers'), ('punch', 'Punch Group'), ('yoris', 'Yoris Africa'), ('logrocket', 'LogRocket'), ('stemlab', 'STLEMLab')]
teams = ''.join(f'<li><img src="img/logo-{k}.jpg" alt="" width="28" height="28"><span>{n}</span></li>' for k, n in TEAMS)

hermit_panel = f'''
  <div class="hermit rv">
    <div class="hermit-l">
      <div class="mark"><img src="img/emblem.svg" alt="" width="56" height="56"><span class="word">codehermit<i aria-hidden="true"></i></span></div>
      <h2>Tech explained in plain words.</h2>
      <p>CodeHermit is where I write and make short videos about code, AI and computers. It is the name most people know me by.</p>
      <div class="chips">{''.join(f'<a href="{u}">{n}</a>' for n, u, _ in CHANNELS[:4])}</div>
    </div>
    <div class="hermit-r">
      <p class="lbl">Latest writing</p>
      {posts()}
      <a class="ul" href="#writing">All writing</a>
    </div>
  </div>'''

home = f'''
<section class="view" data-view="home">
  <div class="hero wrap">
    <div class="hero-text">
      <p class="kicker ld">Senior software engineer <span class="sep">·</span> Lagos, Nigeria <span class="sep">·</span> <span class="lagos">remote</span></p>
      <h1 class="ld">Hello, I’m Kene. I build whole products and lead the teams that keep them running. <span class="soft">Nine years across backend, frontend and infrastructure, today as co-founder and CTO of <img class="inline-logo" src="img/logo-notjustevent.jpg" alt="">NotJustEvent.</span></h1>
      <div class="hero-act ld">
        <a class="btn btn-solid" href="#work">See the work {GO}</a>
        <a class="btn btn-line" href="#contact">Get in touch</a>
        <span class="hero-links"><a class="ul" href="{GITHUB}">GitHub</a><a class="ul" href="{LINKEDIN}">LinkedIn</a></span>
      </div>
    </div>
    <div class="disc ld">
      <div class="disc-in"><img src="img/kene.webp" alt="Kenechukwu Nnakwue" width="1100" height="1196"></div>
      <div class="disc-top" aria-hidden="true"><img src="img/kene.webp" alt="" width="1100" height="1196"></div>
    </div>
  </div>

  <div class="wrap rv">
    <div class="teams"><p>Teams I’ve built with</p><ul>{teams}</ul></div>
  </div>

  <div class="wrap block">
    <div class="sec-head rv">
      <h2>Selected work <span class="soft">Three of nine products I built or led.</span></h2>
      <a class="go" href="#work">All work {RIGHT}</a>
    </div>
    <div class="tiles">{tile(BY['notjustevent'], full=True)}{tile(BY['pilotly'])}{tile(BY['entrecore'])}
    </div>
    <div class="after rv"><a class="btn btn-solid" href="#work">See all nine projects {GO}</a></div>
  </div>

  <div class="wrap block exp">
    <div class="exp-l rv">
      <h2>Experience</h2>
      <p>I started with client websites in 2017 and have led engineering teams since 2023. I still write the code: architecture, review, and the hard parts of the build.</p>
      <a class="go" href="#experience">Full experience {RIGHT}</a>
    </div>
    <ol class="exp-r">{exp_rows(False)}</ol>
  </div>

  <div class="wrap block">{hermit_panel}
  </div>
</section>'''

order = ['notjustevent', 'pilotly', 'entrecore', 'flamepay', 'yacht-crew-center', 'skybod-carepass', 'naijagrocer', 'credway', 'yoris-africa']
fulls = {'notjustevent', 'flamepay', 'naijagrocer'}
work = f'''
<section class="view" data-view="work" hidden>
  <div class="wrap page-head">
    <p class="kicker ld">Work</p>
    <h1 class="ld">Nine products I built or led. <span class="soft">Each frame holds the live site: switch the device, and keep scrolling to move through the page.</span></h1>
  </div>
  <div class="wrap">
    <div class="tiles">{''.join(tile(BY[s], full=s in fulls) for s in order)}
    </div>
  </div>
  <div class="wrap block">
    <div class="sec-head rv"><h2>Open source <span class="soft">Tools I build in the open.</span></h2></div>
    <div class="oss">
      <a class="oss-c rv" href="{GITHUB}"><h3>Linqsy {NE}</h3><p>File sharing over your local network. Start it from the command line, and nearby devices join in a browser with a QR code or a link.</p><span>TypeScript, Node.js, Fastify, WebSockets, React. Published on npm.</span></a>
      <a class="oss-c rv" href="{GITHUB}"><h3>BriefProbe {NE}</h3><p>Research tooling that finds contradictions, missing decisions and already-settled decisions in a software brief, and checks its claims against the codebase.</p><span>Python, LLM evaluation, agent-based code search.</span></a>
    </div>
  </div>
</section>'''

skills = ''.join(f'<div class="row rv"><h2>{k}</h2><p>{v}</p></div>' for k, v in SKILLS)
experience = f'''
<section class="view" data-view="experience" hidden>
  <div class="wrap page-head">
    <p class="kicker ld">Experience</p>
    <h1 class="ld">From building features to leading delivery. <span class="soft">More than nine years across backend, frontend and infrastructure, and still close to the architecture, the code and the release.</span></h1>
    <div class="hero-act ld"><a class="btn btn-solid" href="{CV}">Download CV {DOWN}</a></div>
  </div>
  <div class="wrap"><ol class="exp-r wide">{exp_rows(True)}</ol></div>
  <div class="wrap block">
    <div class="sec-head rv"><h2>Technical range <span class="soft">What I use in production.</span></h2></div>
    <div class="case flush">{skills}</div>
  </div>
  <div class="wrap block">
    <div class="sec-head rv"><h2>Education</h2></div>
    <div class="case flush"><div class="row rv"><h2>2019</h2><p>Bachelor’s degree in Computer Science, Federal University Otuoke, Nigeria.</p></div></div>
  </div>
</section>'''

chan = ''.join(f'<li class="rv"><a href="{u}"><b>{n}</b><span>{d}</span>{NE}</a></li>' for n, u, d in CHANNELS)
arts = ''.join(f'<a class="art rv" href="{u}"><time>{d}</time><h3>{t}</h3><p>{s}</p><span class="go">Read on DEV {NE}</span></a>' for d, t, s, u in POSTS)
writing = f'''
<section class="view" data-view="writing" hidden>
  <div class="wrap page-head">
    <p class="kicker ld">Writing</p>
    <h1 class="ld">Tech explained in plain words. <span class="soft">I write and make short videos as CodeHermit, about code, AI and how computers work.</span></h1>
  </div>
  <div class="wrap"><div class="arts">{arts}</div></div>
  <div class="wrap block">
    <div class="hermit rv">
      <div class="hermit-l">
        <div class="mark"><img src="img/emblem.svg" alt="" width="56" height="56"><span class="word">codehermit<i aria-hidden="true"></i></span></div>
        <h2>The studio behind the videos.</h2>
        <p>CodeHermit is where I teach in public. I also built the software behind it: it scripts, renders, schedules and posts every video, and reads back how each one did.</p>
      </div>
      <ul class="chan">{chan}</ul>
    </div>
  </div>
  <div class="wrap block">
    <div class="case flush"><div class="row rv"><h2>Also</h2><p>Since 2022 I have sat on LogRocket’s content advisory board, reviewing developer articles and videos for technical accuracy.</p></div></div>
  </div>
</section>'''

about = f'''
<section class="view" data-view="about" hidden>
  <div class="wrap page-head about-head">
    <div>
      <p class="kicker ld">About</p>
      <h1 class="ld">I’m Kene. <span class="soft">My name is Kenechukwu Nnakwue. Most people call me Kene; online, I’m CodeHermit.</span></h1>
    </div>
    <div class="disc ld">
      <div class="disc-in"><img src="img/kene.webp" alt="Kenechukwu Nnakwue" width="1100" height="1196"></div>
      <div class="disc-top" aria-hidden="true"><img src="img/kene.webp" alt="" width="1100" height="1196"></div>
    </div>
  </div>
  <div class="wrap case">
    <div class="row rv"><h2>Now</h2><p>I’m a senior software engineer based in Lagos, Nigeria. I’m co-founder and CTO of NotJustEvent and Head of Engineering at Techsense Developers, where I lead technical direction without stepping away from implementation.</p></div>
    <div class="row rv"><h2>How I work</h2><div><p>I like difficult product problems and clear engineering decisions. For more than nine years I’ve built web products, APIs, integrations and delivery infrastructure across logistics, events, commerce, care and business operations.</p><p>My work now combines hands-on engineering with architecture, technical direction, code review, mentoring, CI/CD and the practical habits that help teams ship dependable software.</p></div></div>
    <div class="row rv"><h2>Architecture</h2><p>Turning product requirements into systems that are clear to build, scale and operate.</p></div>
    <div class="row rv"><h2>Engineering</h2><p>Working across frontend applications, APIs, data, integrations, infrastructure and delivery pipelines.</p></div>
    <div class="row rv"><h2>Leadership</h2><p>Setting direction, reviewing decisions, mentoring engineers and improving how teams work together.</p></div>
    <div class="row rv"><h2>In the open</h2><p>I build open-source tooling, including BriefProbe and Linqsy, and review developer education content as a member of LogRocket’s content advisory board.</p></div>
    <div class="row rv"><h2>Outside work</h2><p>Gaming, films, football and fitness. Those are the things I usually make time for when I’m away from engineering.</p></div>
  </div>
</section>'''

contact = f'''
<section class="view" data-view="contact" hidden>
  <div class="wrap page-head">
    <p class="kicker ld">Contact</p>
    <h1 class="ld">Tell me what you’re working on. <span class="soft">I usually reply within a day.</span></h1>
  </div>
  <div class="wrap contact-grid">
    <form class="form rv" id="contactForm" novalidate>
      <div class="f2">
        <label class="field"><span>Name</span><input id="cf-name" name="name" type="text" autocomplete="name" required></label>
        <label class="field"><span>Email</span><input id="cf-email" name="email" type="email" autocomplete="email" required></label>
      </div>
      <label class="field"><span>Subject</span><input id="cf-subject" name="subject" type="text" required></label>
      <label class="field"><span>Message</span><textarea id="cf-message" name="message" rows="6" required></textarea></label>
      <div class="form-end">
        <button class="btn btn-solid" type="submit">Send message {GO}</button>
        <p class="form-note" id="formNote" role="status" aria-live="polite"></p>
      </div>
    </form>
    <aside class="aside rv">
      <div><h2>Or write directly</h2><div class="mail"><a class="email" href="mailto:nnakwuekenny@gmail.com">nnakwuekenny@gmail.com</a><button class="btn btn-line copy" type="button">Copy address</button></div></div>
      <div><h2>Elsewhere</h2><ul class="links"><li><a class="ul" href="{GITHUB}">GitHub</a><span>Code and open-source work</span></li><li><a class="ul" href="{LINKEDIN}">LinkedIn</a><span>Professional background</span></li><li><a class="ul" href="#writing">CodeHermit</a><span>Videos and articles</span></li></ul></div>
      <div><h2>Where</h2><p>Lagos, Nigeria, working remotely across time zones. It is <span class="lagos">UTC+1</span> for me right now.</p></div>
    </aside>
  </div>
</section>'''

cases = ''.join(case(BY[s], BY[order[(i + 1) % len(order)]]) for i, s in enumerate(order))

page = f'''<!DOCTYPE html>
<html lang="en" data-mode="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kene Nnakwue portfolio prototype</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=JetBrains+Mono:wght@700&display=swap">
<link rel="stylesheet" href="site.css">
</head>
<body>

<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="#home" aria-label="Kene Nnakwue, home"><img src="img/emblem.svg" alt="" width="30" height="30"><span>Kene Nnakwue</span></a>
    <nav class="nav" aria-label="Main">
      <a href="#work">Work</a><a href="#experience">Experience</a><a href="#writing">Writing</a><a href="#about">About</a><a href="#contact">Contact</a>
    </nav>
    <div class="top-end">
      <button class="lamp" id="mode" type="button" aria-label="Switch to dark mode" aria-pressed="false">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="3.6" r="1.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 6.2 17 9.4H7z" fill="currentColor"/><rect x="7.9" y="10.6" width="8.2" height="10.4" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.5"/><path class="flame" d="M12 12.9c1.5 1.7 2.1 2.9 2.1 4a2.1 2.1 0 0 1-4.2 0c0-1.1.6-2.3 2.1-4z"/></svg>
      </button>
      <a class="btn btn-solid cv" href="{CV}">Download CV {DOWN}</a>
      <button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span></span><span></span></button>
    </div>
  </div>
</header>

<div class="menu" id="menu" hidden>
  <nav aria-label="Menu">
    <a href="#home">Home</a><a href="#work">Work</a><a href="#experience">Experience</a><a href="#writing">Writing</a><a href="#about">About</a><a href="#contact">Contact</a><a href="{CV}">Download CV</a>
  </nav>
</div>

<main>{home}{work}{cases}{experience}{writing}{about}{contact}
</main>

<div class="wrap closing">
  <div class="talk rv">
    <h2>Have a product that needs a senior engineer? <span>Write to me.</span></h2>
    <div class="mail">
      <a class="email" href="mailto:nnakwuekenny@gmail.com">nnakwuekenny@gmail.com</a>
      <button class="btn btn-ink copy" type="button">Copy address</button>
    </div>
    <p class="talk-n">I usually reply within a day.</p>
  </div>
</div>

<footer class="foot wrap">
  <span>© 2026 Kenechukwu Nnakwue</span>
  <span class="foot-l"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#writing">Writing</a><a href="#about">About</a><a href="{GITHUB}">GitHub</a><a href="{LINKEDIN}">LinkedIn</a></span>
</footer>

<div class="curtain" aria-hidden="true"><img src="img/emblem.svg" alt="" width="64" height="64"></div>

<script src="site.js"></script>
<!--HOT-->
</body>
</html>
'''
page = page.replace('<!--HOT-->\n', '').replace('"img/', '"' + IMG)
open(OUT, 'w').write(page)
print('written', len(page), 'bytes;', page.count('class="view"'), 'views')
