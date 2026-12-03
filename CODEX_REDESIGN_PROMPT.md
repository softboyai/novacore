# Task: redesign novacorehub.com in this repository

You are working in the repository for https://novacorehub.com. It is currently a static site: index.html, business-services.html, css/style.css, js/main.js, content/*.json, admin/, sitemap.xml and an images/ folder. Redesign it into a modern, award-level site with two clearly separated pillars under one company.

Work on a new git branch called `redesign`. Never push to main. Make small commits.

## Step 0: install and review the UI skill

Before anything else, install the UI/UX design skill for Codex by running, in the repo root:

`npx --yes ui-ux-pro-max-cli@latest init --ai codex`

This is a third-party skill. Read the files it installs before you use them. Do not run any bundled script that touches the network, environment variables or secrets. If the install fails, say so in REDESIGN_PLAN.md and continue with the design rules in this prompt.

Use the skill's design-system search for this brief: "B2B AI engineering company and training academy, Rwanda, dark and light mode, developer-grade polish." Record what it recommends in REDESIGN_PLAN.md. Where the skill and this prompt disagree, this prompt wins.

## Phase A: read-only audit and plan, then stop

Do not change any site file in this phase.

1. Read every file listed above. Do not open, print or quote any `.env` file. Only report that it exists.
2. View every file in images/ and write `images/INVENTORY.md`: file name, what it actually shows, size, and planned action (see "Photos and images"). Do not guess from file names.
3. Write `REDESIGN_PLAN.md` containing:
   - every current page, section and route, and what it becomes
   - every claim on the current site that cannot be backed up
   - the detected hosting setup and how redirects will be done
   - the technical problems found (Tailwind loaded from a CDN script, very large PNGs, missing image sizes, relative og:image paths, canonical mismatch between `/business-services` and `/business-services.html`, placeholder form IDs, one-URL sitemap)
   - your stack recommendation. Choose one of: (a) plain static HTML with a compiled Tailwind stylesheet and small vanilla JS, or (b) Astro with Tailwind and static output. Both must deploy as static files to the current host with no server runtime. Justify the choice for a solo developer who maintains it. Do not use a heavy framework or a backend.
   - design tokens (colours, type scale, spacing, radius, shadows, motion durations and easings) for light and dark mode
4. Stop and wait for my approval before Phase B.

## Deletion orders (apply in Phase B)

These items are deleted, not archived:
- `content/business-testimonials.json`
- `images/milanova 4.jpg`
- every mention of Milanova anywhere on the site
- the "+60% inquiries in 60 days" example and the unnamed example cards on the old business page
- `business-services.html`, once the new `/solutions/` pages are live and the 301 redirect is in place

Everything else that is removed from the public site (old student, sponsor and testimonial sections and their content) goes to `archive/` first.

No URL on the site ends in `.html`. Use clean URLs with trailing slashes. `/index.html` redirects to `/`. Internal links never include `.html`.

## Naming and positioning

- The brand is written **NovaCore hub**, with a capital N and C and a lowercase "hub". The pillars are **NovaCore Solutions** and **NovaCore Academy**. The domain and email stay novacorehub.com. Use this spelling in every visible place: wordmark, headings, titles, meta tags, footer, structured data.
- Footer legal line: "NovaCore hub is registered as NOVAcore HUB LTD."
- Company line: NovaCore hub builds AI systems for organizations in Rwanda and teaches their teams to use AI in their own work.
- The vision is applied AI in every industry. AI here is not only about documents. It covers text, images and video, voice and speech, prediction, search and question answering, optimization, anomaly detection, and agents that finish tasks with human approval.
- Do not describe the business as "AI automation". Do not mention n8n anywhere.
- NovaCore Solutions is delivered by the founder and engineer, not by students or learners. Do not write "vetted specialists" or any team claim.
- NovaCore Academy is an open-source AI lab with no office. The campus is public GitHub repositories plus live labs online or at the client's venue. It sells mainly to organizations, NGOs and universities, plus 1-on-1 research and capstone clinics. It does not chase individual tuition.

## Voice and copy rules

- Company voice. Write "NovaCore hub", "NovaCore Solutions", "NovaCore Academy", or speak to the reader as "you". Never write "I", "me" or "my". The founder's personal voice lives on his portfolio, which About links to.
- Plain, short sentences. Outcome first, tools second.
- No em dash or en dash characters anywhere, in copy or code comments.
- Do not use: seamless, robust, leverage, cutting-edge, transform, unlock, empower, game-changing, state-of-the-art, holistic, ecosystem, "in today's world". No "not X but Y" contrasts. No closing line that repeats the section. Do not pad lists to three. Straight quotes only.

## What is allowed to be claimed

- Built and real: business websites, booking systems with an admin dashboard (Pili Pili Boutique Hotel), the Bugesera Lodge website, full-stack work in React, Node.js, PostgreSQL and MongoDB, technical and local SEO, Google Business Profile and business email setup.
- Everything about AI systems, RAG and Academy workshops is a Pilot offer or a Workshop, never a finished product. Card labels are exactly: Built, Pilot offer, Service, Workshop.
- Never invent clients, testimonials, numbers, awards, team size, case studies or "trusted by" claims. Every industry AI example carries the label "Example use case, not a delivered project."
- The founder has a BBICT degree from Mount Kenya University and has worked with more than 20 clients as a freelancer. Use this once, in About, and flag it in TODO.md for the owner to confirm.

## Existing copy

Existing sections in index.html: home, mission, register, who-we-help, students, partners, about, programs, how-it-works, why-novacore, meet-our-team, business-services, testimonials, sponsor-us, contact.

- Rewrite: home, business-services (becomes NovaCore Solutions), contact, about.
- Move into NovaCore Academy, rewritten: programs and how-it-works, only the parts that fit organizational workshops, university partnerships and 1-on-1 clinics. Remove cohort enrolment and individual-tuition framing.
- Archive and remove from the public site: mission, register, who-we-help, students, why-novacore, meet-our-team, testimonials, sponsor-us.
- Do not render `content/testimonials.json`. Archive it. Put "Confirm or delete the old testimonials" in TODO.md.
- Partners: show iSmart House, BinaryTree and any other logo only if the owner confirms the partnership is current. Default is hidden.
- Starting prices: keep the ones in business-services.html as "from" prices on Solutions. Flag them in TODO.md.
- Delete these sentences wherever they appear: "a growing team", "trusted by", "student teams" delivering client work, "experienced mentors and industry professionals", "No sponsors yet", and any empty students gallery.
- Location: write "Kigali, Rwanda" only. The repo has conflicting addresses. List them in TODO.md.
- Keep working parts: the Formspree endpoint, GA4, the iubenda cookie consent, the contact email and phone. Do not hard-code secrets.

## Photos and images

Existing images that relate to training, sessions, students or education go to NovaCore Academy pages. Everything else is archived or deleted. Rules:

- Inventory first (images/INVENTORY.md), then apply these rules.
- Training and session photos (for example the ismart1 to ismart5 images, studenta.png, education.png, university photos): use them in Academy if they show real training. Show them in a clean gallery or a hero strip with captions that say only what the photo shows. Add "Confirm everyone shown agreed to appear" to TODO.md. Never show identifiable minors.
- Founder portrait: use `images/jmv.jpg` only if it is a clear portrait of the founder. Resize it. Use it in About.
- Logo: see "Logo and brand mark" below.
- Large AI-style illustrations (bgweb, biz, bridge, businessgrowth, experiencegap, handshake, nova.png, nova12.jpg): remove from pages and archive. Replace with CSS or SVG diagrams.
- Partner and university logos (iSmart House, binary tree, Harambee, MKU, UTB): hide unless confirmed current.
- Project screenshots: Pili Pili and Bugesera Lodge cards need real screenshots. If none exist, hide the image area and list "Add screenshots" in TODO.md. Never generate fake mockups.
- Every kept image: WebP (with a fallback only if needed), hero under 200 KB and others under 120 KB, width and height attributes, meaningful alt text, responsive srcset, `loading="lazy"` except the first screen.
- The `videos/` folder holds Git LFS pointers. Do not reference those files.

## Design direction

Take principles from these references. Do not copy their logos, layouts, code, text or assets.

- **Vercel:** precision. Black and white contrast, hairline borders, a visible grid, tight large headings, monospace accents, fast pages.
- **Linear:** dark-first polish. Soft radial glow behind the hero, crisp cards with a subtle border highlight, smooth reveals, keyboard-friendly interaction.
- **Stripe:** depth and clarity. A layered gradient hero used with restraint, polished product visuals and diagrams, generous spacing, clear hierarchy.
- **Spotify:** bold colour blocks, large type, pill chips, immersive cards. Map this to the two pillar colours.
- **Monzo:** warmth and plain speech. Friendly, rounded cards, short human headlines, and one bold accent moment used sparingly so the page feels approachable and trustworthy. Take the warmth, not the colour. Do not use Monzo's coral. The site keeps its navy base and the two pillar colours.
- **Award-winning sites** (Awwwards, CSS Design Awards): one memorable moment per page, scroll storytelling, strong typography. Never at the cost of speed or accessibility.

### Tokens

- Anchor brand colour: navy #0A2A66, used for the logo tile, primary buttons in light mode and glow accents.
- Solutions accent: blue. Academy accent: teal. Pick values that pass 4.5:1 contrast for text in both modes (for example light mode #1A56DB and #0F766E, dark mode lighter equivalents such as #6EA8FF and #2DD4BF). Define them as CSS variables for each mode.
- Dark mode surfaces: near-black navy background, slightly lighter card surface, borders at about 8 percent white, text at about 92 percent white and muted text at about 65 percent. Light mode: white and soft grey.
- Type: Geist Sans and Geist Mono (self-hosted, open licence, check the licence file) or Inter. Headings weight 600, letter-spacing about -0.02em, sizes with clamp(). Body 17 to 18px with 1.55 line height. Two font files at most.
- Radius: 10px for buttons and inputs, 16px for cards, full pills for chips and tags. Spacing on an 8px scale.

### Logo and brand mark

- Wordmark: "NovaCore" in semibold plus "hub" in regular or the accent colour, with a simple monogram mark. Build it as SVG.
- Check `images/novacore.png` and `images/NOVa1.jpg`. If the existing logo has a baked-in background colour, extract a transparent version. If you cannot, place it on a navy #0A2A66 tile.
- Produce three lockups: for light backgrounds, for dark backgrounds, and a navy tile (white mark on #0A2A66) used for the favicon, the apple-touch icon (180px), a maskable app icon and the social preview.
- Define a minimum size and clear space. The logo must read on the navbar background in both modes and when the navbar turns to frosted glass.

### Navbar

- Sticky, 64px high. Transparent over the hero at the top. After a small scroll it becomes frosted glass (backdrop blur about 12px, 1px border). On mobile it hides on scroll down and returns on scroll up.
- Desktop: logo, Solutions and Academy menus, Industries, Work, About, a theme toggle, and a primary "Book a call" button. Solutions and Academy open a panel with two columns, short descriptions and icons. Panels work with keyboard, touch and hover, close on Escape and outside click.
- The active pillar shows a small dot in its accent colour.
- Mobile: a hamburger opens a full-screen drawer with large links, pillar accordions, the theme toggle and a fixed CTA at the bottom. Trap focus in the drawer and restore it on close.
- On Academy pages the main button reads "Request a workshop". On other pages it reads "Book a call".

### Dark mode

- Follow the system setting by default. The toggle offers light and dark and remembers the choice (wrap storage access in try/catch). Apply the theme with a tiny inline script before first paint so there is no flash.
- Design and test both modes. Update `meta name="theme-color"` for each. Diagrams, screenshots frames, code blocks, form fields and focus rings must all work in both.

### Hero (home)

- Big headline "Applied AI for every industry." Subhead below. Two equal pillar buttons.
- Background: a faint grid and a soft radial glow in the brand blue and teal. Static when reduced motion is on.
- Show a rotating phrase inside the subhead area, for example "AI for health, farms, banks, schools, hotels, logistics" with a gentle crossfade every few seconds, paused on hover and on reduced motion.
- Under the buttons, an interactive "Ways AI is used" panel with tabs: Text and chat, Documents and data entry, Images and video, Voice and speech, Prediction, Search and Q&A, Optimization, Anomaly detection, Agents with approval. Each tab shows three example uses from different industries (from the industries copy below). This shows the range beyond documents. Every example carries the label "Example use case, not a delivered project."
- Two pillar cards with equal weight. On desktop a soft spotlight follows the cursor over each card. On touch devices it is off.

### Motion

- Reveal on scroll: fade plus 12px rise, 400 to 600 ms, easing cubic-bezier(.2,.7,.2,1), 60 ms stagger. Use IntersectionObserver.
- Animate only transform and opacity. No scroll-jacking. No autoplay video. No layout shift.
- Hover: cards lift 2px with a border glow. Buttons shift their gradient slightly and nudge the arrow 2px. Press state scales to 0.98. Links get an animated underline.
- Use the View Transitions API for page changes where supported, as progressive enhancement.
- Respect `prefers-reduced-motion`: remove movement and keep fades short.
- A moving industries marquee is allowed. It pauses on hover and focus and is off for reduced motion.

### Buttons

- Primary: solid, high contrast (white on near-black in dark mode, white on navy in light mode). Secondary: 1.5px border. Tertiary: text link with an arrow. Pillar buttons use the pillar accent.
- Heights 40 and 48px. Minimum touch target 44px. Define hover, focus-visible (2px ring with offset), active, loading and disabled states.
- Only one primary button per screen of content.

### Mobile

- Design at 360px first and check up to 430px and tablets.
- Sticky bottom bar with the primary CTA and a phone button. It hides at the contact form and when the keyboard is open.
- Respect safe areas (`viewport-fit=cover`, `env(safe-area-inset-*)`). Use `dvh`, not `vh`.
- No hover dependence. Industry chips scroll horizontally. Tap targets 44px or larger. Body text never below 16px.

### CTA system

- One clear primary action per section. Label by outcome: "Book a 20-minute call", "Request a workshop", "Have something built", "Train my team".
- Under main buttons, small reassurance text: "20 minutes. No preparation needed."
- Every page ends with a CTA band that offers the three choices from the contact page.
- The contact form is one page with progressive fields, inline validation, clear error and success states (success explains what happens next), and a honeypot field. Labels are always visible.

### Footer

- A final CTA band, then a large footer: wordmark and one-line description, four columns (Solutions, Academy, Industries, Company), email and phone, GitHub and the founder's portfolio as plain text links, the legal line, a privacy link, a theme toggle and back to top.
- Same dark treatment in both modes so the page ends strongly. Never use a newsletter signup.

### Not recommended

A command palette, a live chat widget, a custom cursor, heavy 3D scenes, autoplay media and any animation library over 20 KB. They add upkeep and weight for one maintainer.

### Performance and accessibility budgets

- LCP under 2.5 s on a mid-range Android phone over 4G. CLS under 0.05. INP under 200 ms.
- JavaScript under 60 KB gzipped in total. CSS under 40 KB gzipped. Two font files.
- WCAG AA contrast, visible focus, skip link, landmarks, keyboard access for menus and tabs, form labels, alt text.

## Site structure

- `/` Home
- `/solutions/` with `/solutions/ai-engineering/`, `/solutions/web-and-booking-systems/`, `/solutions/seo/`
- `/academy/` with `/academy/workshops/`, `/academy/universities/`, `/academy/open-source-lab/`
- `/industries/` with `/industries/health/`, `/industries/finance/`, `/industries/agriculture/`, `/industries/legal/`, `/industries/hospitality/`, `/industries/education/`, `/industries/ngos/`, `/industries/sme-retail/`
- `/insights/` (template only, hidden until three real articles exist)
- `/work/`
- `/about/`
- `/contact/`
- a designed 404 page

Redirects: `/business-services`, `/business-services.html` and `/index.html` go to their new clean URLs with 301. Detect the host from the README and config. If it is Netlify, create `_redirects`. Otherwise create the equivalent. State which in REDESIGN_PLAN.md.

## Contact flow

One `/contact/` page with three choices at the top: "Have something built", "Train my team", "Not sure". Support `?need=build`, `?need=train` and `?need=not-sure`.

- Build: name, organization, what you want built, timeline, budget range, email, phone.
- Train: name, organization, organization type, team size, on site or online, goal, email, phone.
- Not sure: name, email, one question: "Do you want it built, or do you want your team to learn to build it?"

Post to the existing Formspree endpoint with a hidden field naming the pillar. Fire GA4 events `solutions_enquiry` and `academy_enquiry`. Email and phone are the main channels. Any messaging-app link is optional and secondary. Email: info@novacorehub.com. Phone: 0787878745.

## Copy deck

Use this copy. Where something is marked [TODO], do not show the placeholder publicly. Hide the element or use the neutral fallback, and add it to `TODO.md`.

### Home

Title: NovaCore hub | Applied AI for every industry, Kigali
Meta description: NovaCore hub builds AI systems for organizations in Rwanda and teaches their teams to use AI in their own work.

H1: Applied AI for every industry.
Sub: NovaCore hub builds AI systems for organizations in Rwanda and teaches their teams to use AI in their own work. Based in Kigali.
Buttons: Have something built (to /solutions/). Train my team (to /academy/). Small link: Not sure? (to /contact/?need=not-sure).

Band heading: Build it, or learn to build it.
Band text: Some organizations want a finished system. Others want their own staff to know how it works. Many want both, with training at handover.

Solutions card
Label: NovaCore Solutions
Heading: Have something built
Text: AI systems, custom software, booking systems and websites for organizations in Rwanda. Designed and delivered by the founder and engineer, not by learners.
Link: Explore Solutions

Academy card
Label: NovaCore Academy
Heading: Train your team
Text: Hands-on sessions where your own staff learn to apply AI and open-source software from GitHub to their daily work. On site or online.
Link: Explore Academy

Industries strip
Heading: AI looks different in every industry.
Text: Pick yours to see what is possible.
Chips: Health, Finance and SACCOs, Agriculture, Legal, Hospitality and tourism, Education, NGOs, SMEs and retail, Logistics and trade, Public services, Energy and utilities, Construction and real estate, Manufacturing, Media, Telecom, Insurance, Environment.

Proof
Heading: Work and open source
Left column, Built projects: Pili Pili Boutique Hotel, booking and admin system. Bugesera Lodge, website. [TODO: screenshots and client permission. Hide a card until both exist.]
Right column, Open-source lab: [TODO: real repository cards. Hide this column if there are no public repositories.]

NovaCore Academy in pictures: [Use the training and session photos here if they are confirmed. Otherwise hide the strip.]

How a pilot works
1. Pick one problem. One piece of work that costs your team time or money.
2. Agree one number. For example claims sent back, minutes per task, or stock-outs. It is recorded first.
3. Build and test. On made-up or consented sample data only.
4. Measure and decide. The number is checked again. You decide what happens next.

About
Heading: Led by Jean Marie Vianney Kamanzi
Text: Full-stack developer in Kigali with a BBICT degree from Mount Kenya University and more than 20 clients as a freelancer. NovaCore hub starts small, so you see something working before any long proposal.
Links: jmkamanzi.com and github.com/softboyai, as plain text links.

Contact band
Heading: Tell us what you need.
Text: Book a 20-minute call. If NovaCore hub cannot help, you will hear that on the call.
Reply time: [TODO: show "Replies within one working day" only if the owner confirms]

### NovaCore Solutions (/solutions/)

Title: AI and Software Development in Kigali | NovaCore Solutions
Meta description: AI engineering, custom web development, booking systems and full-stack software for organizations in Kigali and across Rwanda.

H1: AI systems and software, built for your organization.
Intro: NovaCore Solutions designs and builds the systems your organization runs on. The founder and engineer leads every project.

Cards:
- AI engineering (Pilot offer). AI systems designed around your data and rules, with a person approving what matters.
- Applied AI and RAG systems (Pilot offer). Assistants that answer from your own knowledge and show their sources.
- Custom web development (Built). Business websites and web apps with an admin dashboard.
- Booking systems (Built). Reservation systems with a dashboard. Pili Pili Boutique Hotel runs on one.
- Full-stack software (Built). Business systems built with React, Node.js, PostgreSQL and MongoDB.
- Technical and local SEO (Service). Technical SEO, Google Business Profile and business email setup, so the right customers find you.

Chips under the cards: React, Node.js, PostgreSQL, MongoDB.
Pricing: show the existing starting prices as "from" prices. Where there is no price, write "Request a quote".
Process: the four pilot steps from the homepage.
CTA: Book a 20-minute call.

### AI engineering (/solutions/ai-engineering/)

Title: AI Development in Rwanda | NovaCore Solutions
H1: AI built around your data, your people and your rules.
Text: AI is not only for paperwork. It can read and write text, understand images and video, listen to speech, forecast demand, answer questions from your own knowledge, plan routes and schedules, spot unusual activity, and carry out tasks with a person approving the result. NovaCore Solutions designs the version that fits your industry and your data, and a person stays in charge of every decision.
Section "Ways AI is used": show the type tabs and the example uses from /industries/.
Section "How it starts": Every engagement starts as a paid pilot on one problem, with one number agreed first.
Section "Your data": Data can be sensitive. Before any real data is shared, you get written confirmation of where it is processed and who can see it. Work starts on made-up or consented data. NovaCore hub will not send your data to an overseas AI service without your written approval. [TODO: owner to confirm where processing happens and have a Rwandan lawyer read this section]
Status label: Pilot offer. Add: No client has used this service yet. [TODO: remove this sentence after the first pilot ends and the client agrees]
CTA: Book a 20-minute call.

### Web and booking systems (/solutions/web-and-booking-systems/)

Title: Websites and booking systems in Kigali | NovaCore Solutions
H1: Websites and booking systems that run your business.
Text: NovaCore hub builds business websites, landing pages and booking systems with an admin dashboard. Pili Pili Boutique Hotel runs on a booking system built by NovaCore hub, and Bugesera Lodge has a website built by NovaCore hub. [TODO: client permission]
Also covers: custom web applications, API integrations, database design, ongoing technical support.
CTA: Book a 20-minute call.

### SEO (/solutions/seo/)

Title: Technical and local SEO in Kigali | NovaCore Solutions
H1: Be found by the customers already searching for you.
Text: Technical SEO, local search, Google Business Profile and business email setup. Pricing starts at the existing "from" price. [TODO: confirm price]
CTA: Book a 20-minute call.

### NovaCore Academy (/academy/)

Title: AI Training in Kigali for Teams | NovaCore Academy
Meta description: Hands-on AI workshops for organizations, NGOs and universities in Rwanda. On site or online, built on open-source tools from GitHub.

H1: Your team learns to apply AI in its own work.
Intro: NovaCore Academy is an open-source AI lab with no office. The campus is a set of public GitHub repositories, plus live labs online or at your venue. Sessions are built for non-coders in organizations, NGOs and universities.

Section "Your team leaves with": A working AI tool built on one of its own tasks. A written playbook. A GitHub repository the team owns.

Section "Formats" (label Workshop):
- Half-day workshop, on site or online.
- Full-day workshop.
- Four-week virtual lab, one session a week.
- 1-on-1 research or capstone clinic.
Price for each: show the price if the owner has supplied one, otherwise "Request a quote". [TODO]

Section "A note on cost": Open-source tools are free to download. Hosting, model usage and upkeep still cost money. Every session covers the real cost, so your team decides with the full picture.

Section "Who it is for": organizations, NGOs and universities in every industry. Link to /industries/.
Gallery: training and session photos, with captions that only describe the photo.
CTA: Request a workshop.

### Workshops (/academy/workshops/)
H1: One real task, built by your own team.
Text: A workshop starts with a task from your team's daily work. During the session the team builds an AI tool for it, with guidance. The team keeps the tool, the playbook and the repository.
Sample half-day agenda: 1. Pick the task and the data that goes with it. 2. Learn the basics of what AI can and cannot do with your material. 3. Build a first version together. 4. Test it on sample data. 5. Write the playbook and agree next steps. [TODO: owner to confirm the agenda]
Data note: Sessions use made-up or consented data only. Participants learn what never to paste into a public AI tool.
CTA: Request a workshop.

### Universities (/academy/universities/)
H1: AI skills for staff and students.
Text: Workshops for staff and student teams, and 1-on-1 research and capstone clinics where a student gets guidance on their own project. The student does the work. NovaCore Academy does not hand in work for anyone.
CTA: Request a workshop.

### Open-source lab (/academy/open-source-lab/)
H1: A campus made of public repositories.
Text: The lab holds templates and guides used in sessions. Everything a team builds in a session lives in a repository the team owns.
[TODO: real repository links and cards. If there are no public repositories yet, do not publish this page. Redirect it to /academy/ until they exist.]

### Industries (/industries/)

Title: Applied AI in every industry | NovaCore hub
H1: AI looks different in every industry.
Intro: Below are possible uses of AI in each industry. They are examples, not delivered projects. In health, finance, legal and any work that affects people, a person makes the final decision.
Interaction: filter chips by industry and by AI type. AI types: Text and chat, Documents and data entry, Images and video, Voice and speech, Prediction, Search and Q&A, Optimization, Anomaly detection, Agents with approval. Filters are kept in the URL hash. No backend.
Label on every entry: Example use case, not a delivered project.
Note on language: Support for Kinyarwanda, French and English needs testing for each use before it is offered. [Show this note once, under the intro.]

For each industry show example uses with their AI type in brackets. Each entry also has a short "Academy session" line.

- Health and clinics. Check insurance claim files for gaps before submission (Documents). Flag possible issues in scans for a clinician to review (Images). Turn spoken clinical notes into text (Voice). Forecast medicine stock and clinic demand (Prediction). Let staff ask questions of clinical guidelines and see sources (Search). Remind patients of appointments in their own language (Text and chat). Academy: staff learn to draft patient information and summarize guidelines, with privacy rules first.
- Finance and SACCOs. Read loan applications and flag gaps for the credit officer (Documents). Spot unusual transactions (Anomaly). Support credit officers with risk signals that a person reviews (Prediction). Answer customer questions in local languages (Text and chat). Summarize call-centre conversations (Voice). Academy: credit and compliance teams learn where AI helps and where it should not be used.
- Agriculture. Spot crop disease and pests from phone photos (Images). Grade coffee or produce quality from images (Images). Forecast yield and market prices (Prediction). Give farmers advice in their own language (Text and chat). Plan collection routes for cooperatives (Optimization). Assemble export records and check them for gaps (Documents). Academy: cooperative staff learn to turn field notes and records into reports.
- Legal. Search and summarize a firm's own documents with sources shown (Search). Compare contract versions (Documents). Draft first versions for a lawyer to review (Text and chat). Transcribe meetings and hearings (Voice). Track deadlines across cases (Prediction). Academy: lawyers and clerks learn safe use of AI for drafting and research, including what never goes into a public tool.
- Hospitality and tourism. A guest assistant that answers from the property's own information (Search). Forecast demand and suggest prices (Prediction). Analyze guest reviews (Text and chat). Tag and describe property photos for listings (Images). Plan itineraries for guests (Optimization). Academy: front desk and marketing staff learn to write guest messages and listings faster.
- Education and universities. A study assistant that answers from course material (Search). Draft feedback against a rubric for a teacher to edit (Text and chat). Build timetables (Optimization). Flag students who may need support, for staff to follow up (Prediction). Teach language skills with speech practice (Voice). Academy: staff and student teams learn AI methods for research, plus 1-on-1 capstone clinics.
- NGOs. Turn field forms and reports into draft donor reports (Documents). Code open-ended survey answers into themes (Text and chat). Monitor project sites from satellite images (Images). Check beneficiary records for errors and duplicates (Anomaly). Translate materials (Text and chat). Academy: programme teams learn AI for reporting, translation and data cleaning.
- SMEs and retail. Forecast demand and stock (Prediction). Recommend products to customers (Prediction). Answer customer questions around the clock (Text and chat). Count stock from shelf photos (Images). Read supplier invoices (Documents). Write marketing drafts in local languages (Text and chat). Academy: owners and managers learn to apply AI to daily admin, marketing and customer replies.
- Logistics and trade. Plan delivery routes (Optimization). Predict arrival times (Prediction). Compare shipping and customs documents for mismatches (Documents). Count items in a warehouse from camera images (Images). Predict vehicle maintenance needs (Prediction). Academy: operations staff learn to prepare documents faster with fewer errors.
- Public services. A citizen assistant that answers from official policies with sources shown (Search). Help staff route cases to the right office (Text and chat). Forecast demand for services (Prediction). Spot unusual claims for review (Anomaly). Academy: teams learn how to evaluate AI tools before adopting them.
- Energy and utilities. Forecast electricity demand (Prediction). Predict outages and equipment failures (Prediction). Spot meter tampering or unusual use (Anomaly). Schedule maintenance crews (Optimization). Academy: technical teams learn to read and question forecasts.
- Construction and real estate. Track site progress from photos and drone images (Images). Estimate material and cost needs (Prediction). Read tender documents and flag requirements (Documents). Support property valuation with comparable listings (Prediction). Academy: project managers learn to apply AI to planning and reporting.
- Manufacturing. Inspect product quality from camera images (Images). Predict machine maintenance (Prediction). Schedule production (Optimization). Answer technicians' questions from manuals (Search). Academy: supervisors learn to read quality and maintenance data.
- Media and creative. Transcribe and subtitle audio and video (Voice). Translate and adapt content (Text and chat). Tag and search large photo and video libraries (Images). Draft scripts and captions for editors (Text and chat). Academy: creative teams learn practical and responsible AI use.
- Telecom. Predict which customers may leave (Prediction). Support agents with answers from the knowledge base (Search). Detect network faults and fraud early (Anomaly). Summarize support calls (Voice). Academy: support teams learn to work with AI assistants.
- Insurance. Triage claims and flag gaps (Documents). Spot possible fraud for investigators (Anomaly). Estimate damage from photos for an adjuster to confirm (Images). Answer policy questions for customers (Text and chat). Academy: claims teams learn where AI helps and where a person must decide.
- Environment. Monitor forest cover from satellite images (Images). Identify wildlife from camera-trap photos (Images). Forecast flood and drought risk (Prediction). Analyze sensor readings for unusual changes (Anomaly). Academy: programme teams learn to use open data and open-source tools.

### Work (/work/)
H1: Work.
Text: Projects built by NovaCore hub.
Cards: Pili Pili Boutique Hotel (booking and admin system), Bugesera Lodge (website). Each card: client, what they needed, what NovaCore hub built, a screenshot. Add a result only if the client gave it in writing. [TODO: Hope Vision Training Center and Big Data Factory Merit websites if the owner has permission; Farm AI Assistant only as a prototype, only if the owner confirms what it does]

### About (/about/)
Use the About text from the homepage, plus a short "How NovaCore hub works" paragraph: Pilots start small. Prices are visible. The founder and engineer leads every project.

### Titles and descriptions
Write a unique title (under 60 characters) and meta description (under 155 characters) for every page from the titles above. One H1 per page.

## SEO and technical requirements

- Follow the "SEO strategy and copy" section. Its titles and descriptions override the earlier ones.
- Real sitemap.xml listing every page, and robots.txt pointing to it.
- Absolute URLs for canonical, og:image and twitter:image. Consistent clean-URL canonicals. Generate a social preview image from the navy logo tile.
- JSON-LD: Organization and ProfessionalService with real data only (name NovaCore hub, Kigali Rwanda, email, phone, links). Remove the old FAQ schema.
- Compile CSS. No Tailwind CDN script in production. Self-host fonts.
- Keep GA4 and the iubenda consent. Add the two conversion events.
- Add a basic privacy page if none exists. Leave the legal wording to the owner and flag it in TODO.md.

## SEO strategy and copy (this section overrides the titles and descriptions above)

### Goal and honest limits

The goal is to own a narrow set of Rwanda and Kigali searches, not to rank for broad terms like "AI Rwanda". Broad terms are held by established players and news sites. Win the specific searches: sector plus Rwanda, service plus Kigali, and the questions managers type before they buy. Never claim to be "best", "leading" or "number one" on the site. Keyword volumes were not measured. In Phase A, list the target queries in `content/seo-plan.md` so the owner can check them in Google Search Console after launch.

### Rules for every page

- Write for a person first. Use the primary keyword once in the title, once in the H1, once in the first 100 words and once or twice in the body. Use close variants naturally. No stuffing.
- One H1. Logical H2 and H3 order. Descriptive link text. Meaningful image alt text.
- Title under 60 characters. Meta description under 155 characters.
- Breadcrumbs on every page below the home page, with BreadcrumbList structured data.
- Every page links to its parent hub, to two related pages, and to the contact page.
- Use FAQ structured data only where the same questions and answers are visible on the page and every answer is true.
- All the rules in "Voice and copy rules" and "What is allowed to be claimed" still apply.

### Page by page

Home
- Primary keyword: applied AI Rwanda. Secondary: AI solutions for organizations in Rwanda, AI training Kigali.
- Title: NovaCore hub | Applied AI for every industry, Kigali
- Meta: NovaCore hub builds AI systems for organizations in Rwanda and trains their teams to use AI. Solutions and Academy, based in Kigali.

NovaCore Solutions (/solutions/)
- Primary: AI and software development Kigali. Secondary: custom software Rwanda, AI solutions for organizations.
- Title: AI and Software Development in Kigali | NovaCore Solutions
- Meta: AI engineering, web development, booking systems and full-stack software for organizations in Kigali and across Rwanda. Book a 20-minute call.

AI engineering (/solutions/ai-engineering/)
- Primary: AI development Rwanda. Secondary: custom AI solutions Rwanda, AI assistant for business Rwanda, RAG chatbot Rwanda.
- Title: AI Development in Rwanda | NovaCore Solutions
- Meta: Custom AI for Rwandan organizations: text, images, voice, forecasting and search over your own knowledge. Paid pilots on one problem.
- FAQ:
  - What can AI do for an organization in Rwanda? AI can read and write text, understand images, listen to speech, forecast demand, answer questions from your own knowledge, plan routes and schedules, and spot unusual activity. Which of these fits depends on your data and goals. A pilot starts with one problem and one number, so you find out at low cost.
  - Does AI work in Kinyarwanda? Support for Kinyarwanda varies by task and is improving. NovaCore hub tests each use case in the languages your team and customers use before offering it.
  - Is it safe to use AI with customer data? It depends on where the data is processed and who can see it. Rwanda has a data protection law, Law 058/2021, with rules on personal data, including sending it abroad. Before any real data is shared, you get written confirmation of where it is processed. [TODO: owner to have a Rwandan lawyer read this answer]
  - How much does it cost? Every engagement starts as a paid pilot on one problem. The price depends on the scope. Request a quote.
  - How long does a pilot take? [TODO: owner to confirm the duration before this question goes live]

Web and booking systems (/solutions/web-and-booking-systems/)
- Primary: website and booking system Kigali. Secondary: hotel booking system Rwanda, web development Kigali, website design Kigali, custom web app Rwanda.
- Title: Website and Booking Systems in Kigali | NovaCore Solutions
- Meta: Business websites, web apps and booking systems with admin dashboards, built in Kigali for hotels, lodges and businesses across Rwanda.
- SEO paragraph (visible, near the top): Hotels, lodges and businesses in Rwanda lose customers when booking is slow or confusing. NovaCore Solutions builds websites and booking systems with an admin dashboard, so guests can book and your team can manage reservations in one place. The founder and engineer builds and supports every system.

SEO (/solutions/seo/)
- Primary: SEO Kigali. Secondary: local SEO Rwanda, Google Business Profile Kigali, technical SEO Rwanda.
- Title: SEO Services in Kigali | NovaCore Solutions
- Meta: Technical SEO, local SEO, Google Business Profile and business email setup for businesses in Kigali and across Rwanda.

NovaCore Academy (/academy/)
- Primary: AI training Kigali. Secondary: AI training for organizations Rwanda, AI training for NGOs Rwanda, open-source AI training.
- Title: AI Training in Kigali for Teams | NovaCore Academy
- Meta: Hands-on AI training for teams in Rwanda. Workshops and labs for organizations, NGOs and universities, on site or online.
- FAQ:
  - Who are the workshops for? Non-coders in organizations: managers, programme officers, administrators, lecturers and their teams. No programming experience is needed.
  - Which tools do you teach? Widely used tools such as ChatGPT, plus open-source tools from GitHub that can run on your own computer or server. [TODO: owner to confirm the tool list, and check each tool's licence before naming it]
  - Do open-source tools cost nothing? They are free to download. Hosting, model usage and upkeep still cost money, and every session covers the real cost.
  - Where do the sessions happen? On site at your venue in Kigali or online. Other locations on request. [TODO: owner to confirm]
  - What does my team need to bring? A laptop each and a stable internet connection. [TODO: owner to confirm]

Workshops (/academy/workshops/)
- Primary: AI workshop Kigali. Secondary: ChatGPT training Kigali, hands-on AI workshop Rwanda, AI workshop for teams.
- Title: AI Workshops for Teams in Rwanda | NovaCore Academy
- Meta: Half-day and full-day AI workshops in Kigali where your own team builds an AI tool for one real task and keeps it.

Universities (/academy/universities/)
- Primary: AI training for universities Rwanda. Secondary: capstone mentoring Rwanda, AI research support for students.
- Title: AI Training for Universities | NovaCore Academy
- Meta: AI workshops for university staff and student teams in Rwanda, plus 1-on-1 research and capstone clinics. The student does the work.

Industries hub (/industries/)
- Primary: AI in Rwanda by industry. Secondary: AI use cases Rwanda.
- Title: AI for Every Industry in Rwanda | NovaCore hub
- Meta: See how AI can be used in health, finance, agriculture, legal, hospitality, education, NGOs and more across Rwanda.

About and Contact
- About title: About NovaCore hub | Kigali. Meta: NovaCore hub is led by Jean Marie Vianney Kamanzi, a full-stack developer in Kigali. See how pilots work and what is on offer.
- Contact title: Contact NovaCore hub | Book a 20-minute call. Meta: Tell NovaCore hub what you need built or what your team should learn. Email, phone or the form.

### Industry landing pages (build these eight first)

Create `/industries/<slug>/` for each of: health, finance, agriculture, legal, hospitality, education, ngos, sme-retail. Each page is built from the matching entry in the industries copy above, plus the unique intro below, plus two or three FAQ drawn only from facts in this prompt, plus links to the relevant Solutions page, the Academy workshops page and the contact page. The other industries stay on the hub page until real content exists. Do not publish thin or near-duplicate pages.

Health, /industries/health/
- Primary: AI for clinics Rwanda. Secondary: AI in healthcare Rwanda.
- Title: AI for Clinics and Healthcare in Rwanda | NovaCore hub
- Meta: How AI can help clinics, hospitals and pharmacies in Rwanda: claims, notes, stock forecasts and staff questions. A person always decides.
- Intro: Clinics, hospitals and pharmacies in Rwanda handle large volumes of records, claims and patient questions. AI can help read and check claim files, turn spoken notes into text, forecast stock, flag issues in scans for a clinician, and answer staff questions from clinical guidelines. In health, a person makes the final decision. NovaCore hub builds pilots and runs workshops for health teams, starting with sample data only.

Finance, /industries/finance/
- Primary: AI for SACCOs Rwanda. Secondary: AI for microfinance Rwanda, AI for banks Rwanda.
- Title: AI for SACCOs, MFIs and Banks in Rwanda | NovaCore hub
- Meta: How AI can help SACCOs, microfinance institutions and banks in Rwanda: loan files, unusual transactions and customer questions.
- Intro: SACCOs, microfinance institutions and banks in Rwanda work with applications, statements, transactions and customer questions every day. AI can help read loan files, spot unusual transactions, support risk signals that an officer reviews, and answer customer questions. The credit officer decides. Data rules matter, so NovaCore hub starts with sample data and confirms in writing where data is processed.

Agriculture, /industries/agriculture/
- Primary: AI in agriculture Rwanda. Secondary: AI for cooperatives Rwanda, AI for coffee exporters.
- Title: AI in Agriculture in Rwanda | NovaCore hub
- Meta: How AI can help farms, cooperatives and exporters in Rwanda: crop photos, quality grading, forecasts, routes and export files.
- Intro: Rwanda's farms, cooperatives and exporters depend on field data, quality checks and export paperwork. AI can help spot crop disease from phone photos, grade produce from images, forecast yield and prices, answer farmers' questions, plan collection routes and check export files for gaps. NovaCore Academy runs workshops for cooperative staff, and NovaCore Solutions builds pilots for agribusinesses.

Legal, /industries/legal/
- Primary: AI for law firms Rwanda.
- Title: AI for Law Firms in Rwanda | NovaCore hub
- Meta: How AI can help law firms in Rwanda search documents, compare contracts and draft first versions. A lawyer reviews everything.
- Intro: Law firms and legal teams read, compare and draft documents all day. AI can search a firm's own documents with sources shown, compare contract versions, draft first versions for a lawyer to review, and transcribe meetings. A lawyer reviews everything. Workshops cover safe use, including what never goes into a public AI tool.

Hospitality, /industries/hospitality/
- Primary: AI for hotels Rwanda. Secondary: AI for tourism Rwanda.
- Title: AI for Hotels and Tourism in Rwanda | NovaCore hub
- Meta: How AI can help hotels, lodges and tour operators in Rwanda: guest questions, demand forecasts, reviews and itineraries.
- Intro: Hotels, lodges and tour operators in Rwanda compete on service and response time. AI can answer guest questions from the property's own information, forecast demand, analyze reviews, tag photos for listings and plan itineraries. NovaCore hub already builds booking systems for hospitality and can add AI pilots on top.

Education, /industries/education/
- Primary: AI in education Rwanda. Secondary: AI for universities Rwanda.
- Title: AI in Education in Rwanda | NovaCore hub
- Meta: How AI can help universities and schools in Rwanda: study assistants, feedback drafts, timetables and student support.
- Intro: Universities and schools in Rwanda support many students with limited staff time. AI can power study assistants that answer from course material, draft rubric-based feedback for teachers to edit, help build timetables and flag students who may need support. Staff always follow up. NovaCore Academy runs workshops for staff and 1-on-1 research and capstone clinics.

NGOs, /industries/ngos/
- Primary: AI for NGOs Rwanda.
- Title: AI for NGOs in Rwanda | NovaCore hub
- Meta: How AI can help NGOs in Rwanda with donor reports, survey analysis, translation and data checks. Training for programme teams.
- Intro: NGOs in Rwanda turn field forms, surveys and reports into donor reports again and again. AI can draft those reports for staff to review, code survey answers into themes, translate materials, check beneficiary records for errors and monitor project sites from satellite images. NovaCore Academy trains programme teams to do this themselves.

SMEs and retail, /industries/sme-retail/
- Primary: AI for small businesses Rwanda.
- Title: AI for Small Businesses in Rwanda | NovaCore hub
- Meta: How AI can help small businesses and shops in Rwanda: demand forecasts, customer questions, invoices and marketing drafts.
- Intro: Small businesses in Rwanda do much of their work by phone and by hand: orders, stock, invoices and customer questions. AI can forecast demand and stock, answer customer questions, read supplier invoices, count stock from shelf photos and draft marketing in local languages. NovaCore hub builds systems and trains owners and managers.

### Structured data

- Organization and ProfessionalService on every page via a shared template: name NovaCore hub, url, Kigali Rwanda, email, phone, areaServed Rwanda, sameAs links to the real GitHub and the founder's portfolio. No rating, review or price data unless real.
- Service schema on each Solutions page. Course or Event schema only for a workshop with a real date and price. BreadcrumbList everywhere. Person schema for the founder on About. FAQPage only for visible FAQ.

### Local and off-site

- Create a Google Business Profile as a service-area business for Kigali. The owner completes the verification. [TODO] Use the same name, phone and email everywhere.
- Add the company to relevant directories and the GitHub organization profile. [TODO: owner to choose which]
- Verify the site in Google Search Console and Bing Webmaster Tools. Add the verification tags as environment-free placeholders and list them in TODO.md.

### Insights section (/insights/)

Build the template (index, article layout with author, date, sources and related links, and Article schema). Do not write the articles. Hide /insights/ from navigation and the sitemap until three real articles exist. Write these target topics into `content/seo-plan.md` for the owner:

1. How a SACCO can use AI without risking member data
2. AI for hotels and lodges in Rwanda: practical uses
3. What a booking system costs in Rwanda
4. Is it safe to put customer data into ChatGPT? Rwanda's data protection law explained
5. Open-source AI tools versus paid subscriptions: the real costs
6. What happens in a half-day AI workshop for NGOs
7. AI in Rwandan agriculture: what works with phone photos and field data
8. What is RAG? A plain explanation for managers
9. Kinyarwanda and AI: what works today and what does not
10. How to pick the first AI project for your organization
11. AI for clinics: what a person must always decide
12. Using AI for donor reports: a practical guide for NGOs

Rules for articles: written or reviewed by the founder with first-hand detail, 800 to 1,400 words, every statistic linked to a source, no invented numbers, one every two weeks at most.

### Measurement

Track these in Search Console monthly: AI training Kigali, AI workshop Rwanda, AI for NGOs Rwanda, AI for SACCOs Rwanda, AI for hotels Rwanda, website and booking system Kigali, hotel booking system Rwanda, SEO Kigali, applied AI Rwanda. Record impressions, clicks and average position in `content/seo-plan.md` once the site is live. New pages usually take months to settle, so judge trends, not single weeks.

## Security

- A `.env` file exists in the repo and is not in `.gitignore`. Do not read or print it. Add `.env` to `.gitignore`, run `git rm --cached` on it, and tell the owner in the final report to rotate every secret in it and remove it from git history. Do not rewrite history yourself.
- Do not commit keys or passwords.

## Done means

- Phase A plan approved, then every route above works, with 301 redirects from the old URLs.
- A search of the built site finds none of: "n8n", "AI automation", "Milanova", "student teams", "growing team", "Trusted by", "No sponsors yet", ".html" in internal links, em dash characters, en dash characters, the words "I", "me" or "my" in copy, or any bracketed [TODO] text.
- The brand reads "NovaCore hub" everywhere visible.
- Every page has the title, meta description, H1, breadcrumbs and structured data from the SEO section. `content/seo-plan.md` exists.
- Both light and dark mode checked on desktop and a 360px phone.
- Mobile Lighthouse scores of 90 or higher for performance, accessibility and SEO, if you can run it. Otherwise report what you could not measure.
- No broken links. No image over 200 KB.
- `TODO.md` lists every open item for the owner: prices, reply time, client permissions, screenshots, repositories, address, partner confirmations, session photo consent, legal wording, data processing location, the 20 clients statement, and old testimonials.

Final report: what changed, what you archived, what you deleted, what you could not verify, and the owner's TODO list. Do not claim anything you did not test.
