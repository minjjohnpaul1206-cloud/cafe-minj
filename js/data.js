/* =========================================================
   CAFÉ MINJ — all site content lives in this one file.
   Edit text here; you never need to touch the other scripts to update
   your resume.
   ========================================================= */

window.CAFE = {
  /* ---------- About you ---------- */
  person: {
    name: "John Paul Minj",
    firstName: "John Paul",
    role: "Business Development & Market Research",
    employer: "Eckstein Engineering Business Solutions",
    degree: "MBA, IIM Jammu (2026)",
    city: "Pune, India",
    website: "johnpaulminj.com",
    /* The CV page: a keyword headline and a short summary, written for
       sales and marketing roles in any industry. */
    headline: "Business Development | Strategy & Project Management | Go-to-Market | Market Research | B2B Sales",
    /* One line on the street and the Express Counter: what I do, for whom */
    pitch: "I pitch Eckstein's India services to European industrial clients, and project-manage a German manufacturer's expansion into India.",
    /* "Right now" on the Express Counter: the current job in three lines */
    now: [
      "Project management: the central point of contact for a German industrial machinery manufacturer's India expansion, coordinating sales and marketing, supply chain and manufacturing, engineering and business setup.",
      "Business development: pitch Eckstein's services to European industrial clients, covering India market discovery, supply chain and manufacturing, and engineering through the Build-Operate-Transfer (BOT) model.",
      "Market research: run India market discovery and market studies for clients: market size, competitors, target customers and how they operate.",
    ],
    /* Roles I'm aiming for: shown on the Express Counter, never with a salary */
    lookingFor: ["Founder's Office", "Business Strategy", "Business Development", "Management Consulting", "Strategic Project Management", "Business Operations", "Growth Strategy", "Product Marketing"],
    summary: "Business development and client project management at Eckstein Engineering Business Solutions: pitching Eckstein's India services to European industrial clients, and project-managing a German industrial machinery manufacturer's India expansion across sales, supply chain and manufacturing, engineering and business setup. MBA, IIM Jammu (2026); B.Tech in Electronics and Communication Engineering, NIT Puducherry (2024). Earlier, closed 14 of 60 qualified prospects (23%) in a six-week sales project, and led the marketing strategy for a farm-stay turnaround in which revenue doubled within a month. An engineering background lets me work comfortably between commercial and technical teams.",
    email: "hello@johnpaulminj.com",
    phone: "+91 99332 24856",
    phoneHref: "tel:+919933224856",
    linkedin: "https://www.linkedin.com/in/johnpaulminj/",
    linkedinLabel: "linkedin.com/in/johnpaulminj",
    /* Your photo, shown in the CV view. */
    photo: "assets/john.jpg",
    /* Illustrated portrait (arch, transparent corners): used on the street card
       and in the speech bubble. */
    illustration: "assets/barista.webp",
    /* Painted café (back wall, window, counter front, floor), drawn with Nano Banana 3.
       Everything you can click stays live on top of it. Set to null for the flat drawing. */
    interiorArt: "assets/interior.webp",
    /* The barista behind the counter: your illustration, cut out.
       Set to null to use the hand-drawn animated barista instead. */
    baristaImage: "assets/pose-stand.webp",
    /* Extra poses, switched automatically: walking between stations, reaching
       up to a shelf, and handing over a cup. Same style as the idle image. */
    baristaPoses: {
      walk: "assets/pose-walk.webp",
      reach: "assets/pose-reach.webp",
      serve: "assets/pose-serve.webp",
      plate: "assets/pose-plate.webp",
      togo: "assets/pose-togo.webp",
      write: "assets/pose-write.webp",
      book: "assets/pose-book.webp",
      frame: "assets/pose-frame.webp",
      cloche: "assets/pose-cloche.webp",
      espresso: "assets/pose-espresso.webp",
      /* animation frames */
      blink: "assets/pose-blink.webp", talk1: "assets/pose-talk1.webp", talk2: "assets/pose-talk2.webp", hands: "assets/pose-hands.webp", wave1: "assets/pose-wave1.webp", wave2: "assets/pose-wave2.webp", wave3: "assets/pose-wave3.webp", shrug: "assets/pose-shrug.webp", tada: "assets/pose-tada.webp", crossed: "assets/pose-crossed.webp", think: "assets/pose-think.webp", phone: "assets/pose-phone.webp", laugh: "assets/pose-laugh.webp", point: "assets/pose-point.webp", thumbs: "assets/pose-thumbs.webp", bill: "assets/pose-bill.webp", jar: "assets/pose-jar.webp", brew: "assets/pose-brew.webp", tongs1: "assets/pose-tongs1.webp", tongs2: "assets/pose-tongs2.webp", tongs3: "assets/pose-tongs3.webp", write1: "assets/pose-write1.webp", write2: "assets/pose-write2.webp", write3: "assets/pose-write3.webp", write4: "assets/pose-write4.webp", write5: "assets/pose-write5.webp",
    },
    /* Optional: put your PDF resume at assets/John-Paul-Minj-Resume.pdf and
       set this to that path. A download button appears in the CV view. */
    resumePdf: "assets/John-Paul-Minj-Resume.pdf",
  },

  /* ---------- Seasonal decorations on the café front: "christmas", or "" for none ---------- */
  season: "christmas",
  /* painted café front for the season (leave empty to use the drawn one) */
  streetArt: { christmas: { scene: "assets/street-christmas.webp", door: "assets/street-christmas-door.webp" } },

  /* ---------- Today's special: the chip shown first at the counter ---------- */
  special: "eckstein-espresso",

  /* ---------- Contact form ----------
     Leave empty and the form opens the visitor's email app, pre-filled.
     To receive messages directly, create a free form at https://formspree.io,
     then paste its endpoint here, e.g. "https://formspree.io/f/abcdwxyz". */
  formEndpoint: "",

  /* ---------- The Express Counter (#work): three case studies ----------
     Each opens at johnpaulminj.com/#work/<id>. No client names, no confidential figures. */
  work: [
    {
      id: "india-expansion", image: "assets/work/india-expansion.webp", cup: "Cold Brew", chapter: "eckstein-espresso",
      title: "Coordinating a German manufacturer's move into India",
      org: "Eckstein Engineering Business Solutions", role: "Project Manager on a client engagement", period: "Ongoing",
      teaser: "The central point of contact between a German industrial machinery manufacturer and Eckstein's teams for its India expansion: sales, supply chain and manufacturing, engineering and business setup.",
      outcomeLabel: "Where it stands",
      outcome: "Ongoing. My job is to give the client one point of contact, and to give leadership on both sides one view of progress, risks and pending decisions.",
      challenge: "A German industrial machinery manufacturer is building its presence in India: a local sales operation, locally manufactured equipment, a local engineering team and its own Indian company. That means many teams across two countries, and almost every workstream depends on another.",
      responsibility: "Project manager, and the client's central point of contact at Eckstein. I coordinate the work; technical and commercial decisions stay with the functional experts and the client's leadership.",
      approach: "Break a big ambition into work packages, each with an owner, a milestone and a next step, and keep the dependencies between them visible every week.",
      actions: [
        "Turn strategy discussions into work packages, milestones, owners and timelines across three workstreams: sales and marketing, supply chain and manufacturing, and engineering support.",
        "Run weekly reviews: track dependencies, follow up on deliverables, and flag bottlenecks, pending decisions and resource needs to leadership.",
        "Market entry: coordinate market mapping, customer segmentation and target-account prioritisation, and the set-up of a structured local sales operation with knowledge transfer from the German sales team.",
        "Manufacturing localisation: coordinate supplier identification, technical assessments, RFQs, cost-estimation inputs and supplier qualification, and join supplier visits with client representatives and technical teams.",
        "Engineering: coordinate German and Indian engineering teams on standards, documentation, knowledge transfer and a phased plan for local capability, including shadow projects.",
        "Business setup: liaise with legal advisors, incorporation consultants and administration on the client's Indian entity and office readiness.",
        "Prepare management updates, roadmaps, action trackers and decision papers for senior stakeholders in Germany and India.",
      ],
      note: "The client, its products, suppliers and timelines stay confidential. Nothing here is a finished result: the engagement is ongoing.",
      skills: ["Project management", "Stakeholder management", "Manufacturing localisation", "Go-to-market", "Project governance"],
    },
    {
      id: "market-entry", image: "assets/work/market-entry.webp", cup: "Espresso", chapter: "eckstein-espresso",
      title: "Pitching India to European machine builders",
      org: "Eckstein Engineering Business Solutions", role: "Business Development & Market Research", period: "Apr 2026 – Present",
      teaser: "Pitching Eckstein's India market, supply-chain and manufacturing, and engineering services to European industrial clients, and running India market studies.",
      challenge: "European, mostly German, industrial companies are curious about India but cautious. Before they commit engineers or money, they need to know which customers exist, how Indian manufacturers actually work, and whether setting up here makes sense for them.",
      responsibility: "Business development: pitching Eckstein's India market, supply-chain and manufacturing, and engineering services to European clients, alongside India market research for clients.",
      approach: "Start with the market, not the pitch: segment it, see how customers really operate, then shape the conversation around what each client needs, including saying so when the answer is no.",
      actions: [
        "Pitched Eckstein's India market discovery, market development and market-study services to European clients.",
        "Pitched Eckstein's supply-chain and manufacturing management in India, and its engineering and automation services through the Build-Operate-Transfer (BOT) model.",
        "Ran company-specific cold email and calling campaigns to German Mittelstand machine builders and secured introductory meetings with owner-managers and senior decision-makers.",
        "Ran India market discovery and market studies for clients: market size, competitors, target segments and how Indian customers produce and buy.",
        "Prioritised accounts in Excel, maintained the account research database and built the corporate pitch deck.",
      ],
      outcome: "Clients get one partner for India, from the first market read through supply chain, manufacturing and engineering.",
      note: "Client names and figures stay confidential.",
      skills: ["Consultative selling", "Lead generation", "Market discovery", "Supply chain & manufacturing", "BOT model"],
    },
    {
      id: "gaudham", image: "assets/work/gaudham.webp", cup: "Latte", chapter: "periyar-latte",
      title: "Turning past guests into the growth plan",
      org: "Gaudham Farm Stay · Periyar Dairy Farm LLP", role: "Marketing Intern", period: "Apr – May 2025",
      teaser: "Customer interviews, a sharper USP and a returning-guest offer for a farm stay's turnaround.",
      challenge: "A farm stay needed a turnaround. Bookings had to grow, and the marketing didn't yet say clearly why someone should choose it over the alternatives.",
      responsibility: "The marketing strategy. A design and content team produced and posted the content; an SEO specialist handled search.",
      approach: "Ask the people who had already stayed, and build the message from their words.",
      actions: [
        "Phoned past guests to understand why they came, what they loved and what nearly put them off.",
        "Turned their answers into the unique selling proposition and the positioning for Instagram and campaigns.",
        "Pulled keywords from the guests' own words and worked with the SEO specialist to match them to what people search for.",
        "Briefed the design and content team on themes and keywords, reviewed what performed and refined the plan.",
        "Proposed a 10% returning-guest offer, agreed it with management and re-engaged past guests directly.",
      ],
      outcome: "Revenue doubled within one month of the turnaround: a team result, built on the offer, the new content and the direct outreach together.",
      skills: ["Customer research", "Positioning & USP", "SEO keyword research", "Creative briefing", "Re-engagement"],
    },
    {
      id: "edukon", image: "assets/work/edukon.webp", cup: "Macchiato", chapter: "edukon-macchiato",
      title: "Six weeks, sixty prospects, fourteen customers",
      org: "Edukon Digital", role: "Sales & Marketing Intern (live project)", period: "Oct – Nov 2024",
      teaser: "The full sales cycle for digital courses: 14 of 60 qualified prospects became paying customers.",
      challenge: "Sell digital development courses to individual learners within a six-week live project.",
      responsibility: "The full sales cycle for my own prospects, from first contact to payment.",
      approach: "Qualify early, listen properly, and keep every conversation moving to a clear yes or no.",
      actions: [
        "Prospected and qualified leads to find people with a real need for the courses.",
        "Explained the courses in terms of each learner's goals and handled their objections honestly.",
        "Followed up consistently and closed the sale myself.",
      ],
      outcome: "14 of 60 qualified prospects became paying customers, a conversion rate of about 23%, and every assigned sales target was exceeded within the six weeks.",
      skills: ["Prospecting", "Qualification", "Objection handling", "Closing", "Customer communication"],
    },
  ],
  /* the short list under the case studies */
  achievements: [
    "Project manager and central point of contact for a German industrial machinery manufacturer's India expansion, across sales, supply chain and manufacturing, engineering and business setup (ongoing).",
    "Closed 14 of 60 qualified prospects (about 23%) in a six-week sales project.",
    "Led the marketing strategy for a farm-stay turnaround in which revenue doubled within a month.",
    "Secured introductory meetings with owner-managers and senior decision-makers at German Mittelstand machine builders through targeted cold outreach.",
    "Built the corporate pitch deck for European machinery audiences and prototyped a sales CRM with its 10-page requirements document.",
  ],

  /* ---------- The shelves (categories) ----------
     station = where the barista goes to make it:
     "machine" | "case" (pastry case) | "shelf" (jar shelf) | "under" (under the counter) */
  shelves: [
    { id: "signature-brews", label: "Signature Brews", sub: "Work experience",
      blurb: "Strong shots pulled from real counters." },
    { id: "brew-school", label: "Brew School", sub: "Education",
      blurb: "Where the craft was learned." },
    { id: "bean-shelf", label: "The Jar Shelf", sub: "Core skills",
      blurb: "Kept in glass jars on the wall, sealed tight against the sea air." },
    { id: "secret-menu", label: "Secret Menu", sub: "Academic projects",
      blurb: "Not on the printed board. Ask the barista." },
    { id: "pastry-case", label: "Pastry Case", sub: "Leadership & certifications",
      blurb: "Best taken with coffee." },
  ],

  /* ---------- The menu (every item = one chapter) ----------
     art: espresso | latte | macchiato | doubleshot | ristretto | cookies |
          jar | cloche | croissant | roll | biscotti | muffin
     jarColor (jars only): label colour for the jar */
  items: [
    {
      id: "eckstein-espresso", shelf: "signature-brews", station: "machine", art: "espresso", accent: "#14354A",
      name: "The Eckstein Espresso",
      kind: "Double shot, dark roast, no filler",
      org: "Eckstein Engineering Business Solutions Pvt. Ltd.",
      role: "Business Development & Market Research",
      period: "Apr 2026 – Present", place: "Pune, India",
      line: "A concentrated shot of German–Indian market entry: pitched, planned and kept on schedule.",
      notes: [
        "Project manager for a German industrial machinery manufacturer's India expansion: the client's central point of contact, coordinating sales and marketing, supply chain and manufacturing, engineering and business setup (ongoing).",
        "Turn strategy discussions into work packages, milestones and owners; run weekly reviews and flag risks, pending decisions and resource needs to leadership.",
        "Pitch Eckstein's services to European clients: India market discovery and studies, supply chain and manufacturing, and engineering and automation through the Build-Operate-Transfer (BOT) model.",
        "Generate leads through company-specific cold email and cold-calling campaigns to German Mittelstand machine builders, securing introductory meetings with owner-managers and senior decision-makers.",
        "Run India market discovery and market studies for clients, including a German packaging automation client's study of how Indian food manufacturers produce and pack.",
        "Built the corporate pitch deck, maintain the account research database in Excel, and prototyped a B2B sales CRM with its 10-page requirements document.",
      ],
      cvNotes: [
        "Project Manager for a German industrial machinery manufacturer's India expansion (ongoing): central point of contact between the client and Eckstein's teams across sales and marketing, supply chain and manufacturing, engineering and business setup.",
        "Structure the engagement into work packages, milestones, owners and timelines; run weekly reviews, flag risks, pending decisions and resource needs to leadership, and prepare management updates and decision documents for stakeholders in Germany and India.",
        "Coordinate manufacturing localisation: supplier identification and evaluation, technical assessments, RFQ preparation, cost-estimation inputs and supplier qualification; join supplier visits with client representatives.",
        "Coordinate the client's go-to-market set-up (market mapping, customer segmentation, target-account prioritisation, local sales operation) and German–Indian engineering knowledge transfer; liaise with legal and incorporation advisors on the Indian entity.",
        "Pitch Eckstein's services to European clients: India market discovery, market development and market studies; supply-chain and manufacturing management in India; and engineering and automation through the Build-Operate-Transfer (BOT) and Global Engineering Centre (GEC) model.",
        "Generate leads through company-specific cold email and cold-calling campaigns to German Mittelstand machine builders, securing introductory meetings with owner-managers and senior decision-makers.",
        "Run India market discovery and market studies for clients, including mapping the production and packaging practices of Indian food manufacturers for a German packaging automation client.",
        "Built the corporate pitch deck, maintain the account research database in Excel, and prototyped a B2B sales CRM with its 10-page Business Requirements Document.",
      ],
      tags: ["Project management", "B2B sales", "Pitching", "Market entry", "Localisation"],
    },

    {
      id: "periyar-latte", shelf: "signature-brews", station: "machine", art: "latte", accent: "#4E7A4A",
      name: "Periyar Farmhouse Latte",
      kind: "Steamed on the farm, silky and seasonal",
      org: "Periyar Dairy Farm LLP (AMG Group of Companies)",
      role: "Marketing Intern",
      period: "Apr 2025 – May 2025", place: "Gaudham Farm Stay",
      line: "I wrote the recipe; the creative team poured it.",
      notes: [
        "Led the marketing strategy for the turnaround of Gaudham Farm Stay: positioning, unique selling proposition (USP) and content themes for Instagram and campaigns.",
        "Conducted customer interviews with past guests by phone and used their feedback to define the USP and messaging.",
        "Selected keywords from customer conversations and worked with the SEO specialist to align them with high-volume search terms.",
        "Briefed the graphic design and content team on themes and keywords, reviewed performance and refined the content plan.",
        "Proposed a 10% returning-guest offer, agreed it with management and re-engaged past guests directly; revenue doubled within one month.",
      ],
      tags: ["Marketing strategy", "Customer insight", "Positioning", "Briefing creative teams"],
    },

    {
      id: "edukon-macchiato", shelf: "signature-brews", station: "machine", art: "macchiato", accent: "#B5452E",
      name: "Edukon Macchiato",
      kind: "Espresso marked with results, six weeks flat",
      org: "Edukon Digital",
      role: "Sales & Marketing Intern (live project)",
      period: "Oct 2024 – Nov 2024", place: "Remote",
      line: "A small cup with a record stained in: sold, closed, over target.",
      notes: [
        "Managed the full sales cycle for digital development courses: prospecting, qualification, objection handling and closing.",
        "Converted 14 of 60 qualified prospects into paying customers, a 23% conversion rate.",
        "Exceeded all assigned sales targets within a six-week engagement.",
      ],
      tags: ["Full sales cycle", "23% conversion", "Closing"],
    },
    {
      id: "iim-double-shot", shelf: "brew-school", station: "machine", art: "doubleshot", accent: "#2F5D8A",
      name: "IIM Jammu Double Shot",
      kind: "Two concentrated years of MBA",
      org: "Indian Institute of Management Jammu",
      role: "Master of Business Administration",
      period: "2024 – 2026", place: "Jammu, India",
      line: "Two beans in one cup: strategy, sales and everything between.",
      notes: [
        "MBA, Indian Institute of Management Jammu, class of 2026.",
        "Coordinator, Infrastructure Committee: selected through a four-stage process; primary liaison for a 1,500-student body across administration and engineering teams.",
        "Where the sales, marketing and strategy behind the Signature Brews were ground.",
      ],
      tags: ["MBA", "IIM Jammu", "2026"],
    },
    {
      id: "nit-ristretto", shelf: "brew-school", station: "machine", art: "ristretto", accent: "#C98A1B",
      name: "NIT Puducherry Ristretto",
      kind: "Restricted pour, engineering strength",
      org: "National Institute of Technology Puducherry",
      role: "B.Tech, Electronics and Communication Engineering",
      period: "2020 – 2024", place: "Puducherry, India",
      line: "Four years pulled short: precise, technical, no wasted water.",
      notes: [
        "B.Tech in Electronics and Communication Engineering, NIT Puducherry, 2024.",
        "The engineering layer under every commercial move, from CRM specification to demand-generation campaigns — and why German machine builders find the conversation easy.",
        "Event Coordinator on campus: led the 'Noise Ignition' music competition end to end.",
      ],
      tags: ["B.Tech", "ECE", "NIT Puducherry"],
    },
    {
      id: "port-blair-cookies", shelf: "brew-school", station: "case", art: "cookies",
      name: "Port Blair School Cookies",
      kind: "Baked in the Andamans, crumbly and classic",
      org: "Khalsa Public School · St. Xavier's School",
      role: "Class XII & Class X (CBSE)",
      period: "2017 – 2019", place: "Port Blair, Andaman & Nicobar Islands",
      line: "Where it all started, before the espresso machine was switched on.",
      notes: [
        "Class XII (CBSE), Khalsa Public School, Port Blair, 2019: 79.4%.",
        "Class X (CBSE), St. Xavier's School, Port Blair, 2017: 74.1%.",
        "Island-born, mainland-brewed.",
      ],
      cvNotes: ["Class XII: 79.4% (Khalsa Public School, 2019). Class X: 74.1% (St. Xavier's School, 2017)."],
      tags: ["CBSE", "Port Blair"],
    },
    {
      id: "bd-beans", cvTitle: "Sales and business development", shelf: "bean-shelf", station: "shelf", art: "jar", jarColor: "#B5452E", jarIndex: 0,
      name: "Business Development Beans",
      kind: "Single origin, ground daily",
      role: "Core skill",
      line: "The house blend behind every order on this menu.",
      notes: [
        "B2B sales, lead generation, cold email and cold calling.",
        "Prospect qualification, pipeline management, account research.",
        "Consultative selling, client presentations, proposal and pitch development.",
      ],
      cvNotes: [
        "Sales, B2B sales, business development, lead generation, cold email, cold calling, prospect qualification, pipeline management, account management, consultative selling, client presentations, proposal and pitch development.",
      ],
      tags: ["B2B", "Pipeline", "Pitching"],
    },
    {
      id: "strategy-beans", cvTitle: "Strategy, market research and project management", shelf: "bean-shelf", station: "shelf", art: "jar", jarColor: "#2F5D8A", jarIndex: 1,
      name: "Market & Strategy Beans",
      kind: "Slow-roasted, pairs well with whiteboards",
      role: "Core skill",
      line: "Roasted for market-entry work across borders.",
      notes: [
        "Market-entry research, market sizing, competitive analysis.",
        "Account segmentation and customer segmentation.",
        "STP and SWOT analysis, go-to-market strategy.",
        "Cross-functional project management, stakeholder management, work packages and milestone tracking.",
      ],
      cvNotes: [
        "Market-entry research, market sizing, competitive analysis, account segmentation, customer segmentation, STP analysis, SWOT analysis, go-to-market strategy, project management, stakeholder management, manufacturing localisation.",
      ],
      tags: ["Market sizing", "GTM", "Project management"],
    },
    {
      id: "marketing-beans", cvTitle: "Marketing", shelf: "bean-shelf", station: "shelf", art: "jar", jarColor: "#C98A1B", jarIndex: 2,
      name: "Marketing Beans",
      kind: "Bright acidity, measures itself",
      role: "Core skill",
      line: "The beans behind a farm stay that doubled its revenue in a month.",
      notes: [
        "Marketing strategy, positioning and USP development.",
        "Customer interviews and keyword research with SEO specialists.",
        "Briefing creative teams, campaign performance analysis, Google Analytics.",
      ],
      cvNotes: [
        "Marketing strategy, positioning, USP development, customer interviews, keyword research, briefing creative teams, campaign performance analysis, Google Analytics.",
      ],
      tags: ["Strategy", "Positioning", "Customer insight"],
    },

    {
      id: "tools-blend", cvTitle: "Tools and languages", shelf: "bean-shelf", station: "shelf", art: "jar", jarColor: "#4E7A4A", jarIndex: 3,
      name: "Tool Shed Blend",
      kind: "Utility roast, always in the pocket",
      role: "Tools & languages",
      line: "Spreadsheet-strong, spec-writing ready.",
      notes: [
        "Microsoft Excel and Microsoft PowerPoint.",
        "CRM design and BRD documentation.",
        "English (fluent), Hindi (fluent).",
      ],
      cvNotes: [
        "Microsoft Excel, Microsoft PowerPoint, CRM design, Business Requirements Document (BRD) writing. Languages: English (fluent), Hindi (fluent).",
      ],
      tags: ["Excel", "PowerPoint", "BRD"],
    },
    {
      id: "ai-blend", cvTitle: "AI tools", shelf: "bean-shelf", station: "shelf", art: "jar", jarColor: "#6B4FD8", jarIndex: 4,
      name: "The AI Blend",
      kind: "Human judgement, machine speed",
      role: "Core skill",
      line: "AI does the legwork. The judgement, the client calls and the final say are mine.",
      notes: [
        "ChatGPT for first-pass market research, which I then check against sources and client conversations.",
        "Claude in PowerPoint, backed by a Claude Project holding our brand guidelines and past decks, so every new client presentation starts on-brand. I write the storyline and check every number.",
        "Prototyped a B2B sales CRM with AI-assisted development and drafted its 10-page BRD for the developer-led build.",
        "Designed and launched this café, johnpaulminj.com, by directing AI tools from concept and copy to code and deployment.",
      ],
      cvNotes: [
        "Claude (Projects, Claude in PowerPoint) for on-brand client presentations; ChatGPT for first-pass market research; all output reviewed and fact-checked.",
      ],
      tags: ["Claude", "ChatGPT", "Brand consistency", "Fact-checking"],
    },

    {
      id: "adaptive-cx", cvTitle: "Adaptive CX platform (Digital Transformation, IIM Jammu)", shelf: "secret-menu", station: "under", art: "cloche",
      name: "The Adaptive CX Special",
      kind: "Off-board special, served under a cloche",
      org: "IIM Jammu, Digital Transformation project",
      role: "Academic project",
      line: "A drink that rewrites its own recipe based on how you're feeling. AI in the cup.",
      notes: [
        "Built the platform's AI decisioning layer by integrating Google Gemini to generate sentiment-adaptive content, replacing static, rule-based marketing messages.",
        "Designed and prototyped a zero-cost automation workflow in Zapier, Google Forms and Google Sheets that captures customer signals in real time and triggers personalised responses.",
      ],
      tags: ["Google Gemini", "Zapier", "Automation"],
    },
    {
      id: "infra-croissant", shelf: "pastry-case", station: "case", art: "croissant",
      name: "Infra Committee Croissant",
      kind: "Layered, four-stage selection",
      org: "IIM Jammu",
      role: "Coordinator, Infrastructure Committee",
      line: "A thousand flaky layers of campus logistics.",
      notes: [
        "Selected through a four-stage selection process.",
        "Primary liaison for a 1,500-student body across administration and engineering teams.",
      ],
      tags: ["Leadership", "IIM Jammu"],
    },
    {
      id: "noise-roll", shelf: "pastry-case", station: "case", art: "roll",
      name: "Noise Ignition Cinnamon Roll",
      kind: "Loud centre, sweet finish",
      org: "NIT Puducherry",
      role: "Event Coordinator",
      line: "A music competition, rolled end to end.",
      notes: [
        "Led the 'Noise Ignition' music competition end to end.",
        "Owned logistics, budgeting and scheduling.",
      ],
      tags: ["Events", "Ownership"],
    },
    {
      id: "analytics-biscotti", shelf: "pastry-case", station: "case", art: "biscotti",
      name: "Analytics Biscotti",
      kind: "Twice-baked, Google certified",
      org: "Google",
      role: "Certification",
      line: "Crunchy with numbers. Dunks well into campaigns.",
      notes: ["Google Analytics for Beginners, certified by Google."],
      tags: ["Google Analytics"],
    },
    {
      id: "project-muffin", shelf: "pastry-case", station: "case", art: "muffin",
      name: "Project Management Muffin",
      kind: "Rises on schedule, Google certified",
      org: "Google",
      role: "Certification",
      line: "Foundations, properly proofed.",
      notes: ["Foundations of Project Management, certified by Google."],
      tags: ["Project management"],
    },
  ],

  /* ---------- The bookshelf: my own writing ----------
     Add a post: copy one block, paste the link from LinkedIn (⋯ → Copy link to post).
     cover: the post's own picture, cropped square, in assets/covers/ (coverTitle: up to two short lines under it)
     motif (cover drawing, used when there is no cover picture): mithai | journey | fridge | waves */
  writing: [
    {
      title: "Who owns the jar on the counter?",
      kicker: "₹5 biscuits, shopkeeper margins and the habit of a nation",
      date: "Nov 2026", platform: "LinkedIn", color: "#8A5A2B", motif: "waves",
      cover: "assets/covers/biscuit.webp", coverTitle: ["The jar on", "the counter"],
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7525938382292590592/",
      excerpt: ["Most of us just take whatever is in the jar on the counter. So if the shopkeeper earns 25 to 50 paise more on every ₹5 pack from one brand, which jar do you think he'll keep in front?", "That's the real game. Win the shopkeeper first. Build the habit later."],
      summary: "A new biscuit entrant isn't trying to win on price: it is paying shopkeepers a bigger margin. At a chai tapri nobody asks for a brand, so the jar in front wins. But decades of habit don't break on margins alone.",
    },
    {
      title: "Mithai, meet the machine",
      kicker: "What India's festive sweet rush can learn from European packing lines",
      date: "Nov 2026", platform: "LinkedIn", color: "#7A2E2E", motif: "mithai",
      cover: "assets/covers/mithai.webp", coverTitle: ["Mithai, meet", "the machine"],
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7525168368354549760/",
      excerpt: ["To meet Diwali demand, these companies produce a huge part of their year's volume in just a few weeks. And in most plants, a lot of it is still packed by hand.", "The interesting part is the recipe never changed. The taste never changed. Only the packing did."],
      summary: "My first Diwali in Pune: long queues at the sweet shops, and on the other side of the counter, festive volumes still packed by hand. European confectioners solved the same peak with robotic lines. The recipe never changed, only the packing did.",
    },
    {
      title: "From the sea to the mountains",
      kicker: "Port Blair, Karaikal, Jammu, Pune",
      date: "Nov 2026", platform: "LinkedIn", color: "#14354A", motif: "journey",
      cover: "assets/covers/journey.webp", coverTitle: ["From the sea", "to the mountains"],
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7522745172477255680/",
      excerpt: ["I grew up in Port Blair, in the Andaman and Nicobar Islands. Life on the islands is beautiful, and it has a pattern. I just felt a pull to see what was outside that loop.", "Confidence isn't something you're born with. You build it, one uncomfortable step at a time."],
      summary: "Why I left the calm island loop, what engineering and the MBA taught me, and how the quiet boy from Port Blair ended up talking to European companies every week. Confidence is built one uncomfortable step at a time.",
    },
    {
      title: "The 'kuch bhi bana do' fridge",
      kicker: "A product idea for Indian kitchens",
      date: "Sep 2025", platform: "LinkedIn", color: "#B07A1E", motif: "fridge",
      cover: "assets/covers/fridge.webp", coverTitle: ["Kuch bhi", "bana do"],
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7371494865907445760/",
      excerpt: ["Introducing our Smart Refrigerator with AI-powered Vegetable Shuffler, transforming the daily \"Kuch bhi bana do\" dilemma into effortless meal planning.", "Freshness tracking, recipe suggestions and smart inventory management, all designed for Indian families."],
      summary: "A campus product concept: a smart refrigerator that tracks freshness and suggests what to cook, built around the everyday Indian question of what to make tonight.",
    },
  ],

  /* ---------- Courses and certificates (shown under the bookshelf) ---------- */
  learning: [
    { title: "The Pre-Sales Engineer's Guide to Whiteboarding: Engaging Executives to Close Deals", by: "LinkedIn Learning", date: "May 2026",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7460285457487122432/" },
    { title: "Building Interpersonal Communication and Relationships with Generative AI", by: "LinkedIn Learning", date: "May 2026",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7460303322395291648/" },
    { title: "Foundations of Project Management", by: "Google", date: "Feb 2025",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7299021663155671040/" },
  ],

  /* ---------- The café rules board ---------- */
  rules: [
    { short: "No bargaining", full: "No bargaining. Everything costs 0.00." },
    { short: "Recruiters skip the queue", full: "Recruiters may skip the queue." },
    { short: "Cold calls, hot coffee", full: "Cold calls are answered with hot coffee." },
    { short: "Don't ask about printers", full: "Do not ask the barista to fix your printer. He studied electronics, not miracles." },
    { short: "Wifi: breweddaily", full: "Wifi password: breweddaily" },
    { short: "Tip with a connection", full: "Tip your barista with a LinkedIn connection." },
    { short: "Island time: off", full: "Island time does not apply to replies. Expect one within a day." },
  ],};

/* In the Christmas season the barista wears a Santa cap and a red apron (frames in assets/xmas/) */
(c => {
  if (c.season !== "christmas") return;
  const xmas = s => s && s.replace("assets/", "assets/xmas/");
  const p = c.person;
  p.baristaImage = xmas(p.baristaImage); p.illustration = xmas(p.illustration);
  for (const k in p.baristaPoses) p.baristaPoses[k] = xmas(p.baristaPoses[k]);
})(window.CAFE);
