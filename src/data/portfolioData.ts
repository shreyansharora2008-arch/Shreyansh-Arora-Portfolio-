export interface FlagshipProject {
  id: string;
  number: string;
  title: string;
  category: string;
  shortTagline: string;
  description: string;
  websiteUrl?: string;
  websiteLabel?: string;
  accentTone: string;
  surfaceTint: string;
  mockupType: 'laptop-scroll' | 'laptop-tabs' | 'laptop-product' | 'creative-deck';
  primaryImage: string;
  galleryImages: {
    src: string;
    caption: string;
    focusArea?: 'top' | 'middle' | 'bottom' | 'full';
  }[];
  tools: string[];
  contribution: string[];
  importantNote?: string;
  caseStudy: {
    objective: string;
    challenge: string;
    process: { step: string; detail: string }[];
    outcome: string;
    highlights: string[];
  };
}

export interface SupportingProject {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  websiteUrl?: string;
  image?: string;
  visualType: 'screenshot-scroll' | 'research-timeline' | 'comparison-study' | 'survey-study';
  tools: string[];
  contribution: string[];
  accuracyNote?: string;
  caseStudy: {
    objective: string;
    challenge: string;
    process: { step: string; detail: string }[];
    outcome: string;
  };
}

export const PROFILE = {
  name: 'SHREYANSH ARORA',
  firstName: 'SHREYANSH',
  lastName: 'ARORA',
  tagline: 'Turning Ideas Into Digital Experiences.',
  roleTitle: 'Digital Marketer & Creative Web Designer',
  positioning: [
    'Digital Marketer',
    'Website Designer & Developer',
    'UI/UX Designer',
    'Freelancer',
    'BBA – Artificial Intelligence Student',
  ],
  intro:
    "I'm a BBA student specialising in Artificial Intelligence, a digital creator and an independent freelancer passionate about building meaningful digital experiences through design, technology and marketing.",
  professionalDescription:
    'I work across website development, UI/UX design, digital marketing, social media management and creative strategy. I enjoy transforming ideas into digital experiences that combine thoughtful design, functionality and purpose.',
  photo: '/assets/profile/shreyansh.jpg',
  aboutCopy: [
    "I'm Shreyansh Arora, a BBA student specialising in Artificial Intelligence, a digital creator and freelancer. I enjoy working at the intersection of design, technology and marketing.",
    'From developing websites and designing user interfaces to managing social media and conducting market research, I enjoy exploring how ideas can become meaningful digital experiences.',
    'I believe good digital work is not just about how something looks. It is about how it communicates, functions and connects with people.',
  ],
};

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'makeup-with-muskan',
    number: '01',
    title: 'Makeup with Muskan',
    category: 'Website Design & Development',
    shortTagline: 'Luxury bridal portfolio & WhatsApp-assisted appointment enquiry flow.',
    description:
      'Designed and developed a complete portfolio and appointment-booking website for a professional makeup artist.',
    websiteUrl: 'https://makeupbymuskan.com',
    websiteLabel: 'makeupbymuskan.com',
    accentTone: '#C89B54',
    surfaceTint: '#F7F1E7',
    mockupType: 'laptop-scroll',
    primaryImage: '/assets/makeup-with-muskan/homepage.jpg',
    galleryImages: [
      {
        src: '/assets/makeup-with-muskan/homepage.jpg',
        caption: 'Hero Section — Bridal beauty showcase with warm editorial cream & gold framing',
        focusArea: 'top',
      },
      {
        src: '/assets/makeup-with-muskan/homepage.jpg',
        caption: 'Bridal Portfolio Gallery — Curated lookbook and signature beauty services',
        focusArea: 'middle',
      },
      {
        src: '/assets/makeup-with-muskan/homepage.jpg',
        caption: 'Appointment Enquiry Form — Date, time & service selection launching a prefilled WhatsApp message',
        focusArea: 'bottom',
      },
    ],
    tools: ['Lovable', 'UI/UX Design', 'Responsive Web', 'WhatsApp Enquiry Flow'],
    contribution: [
      'Complete website design',
      'Complete website development',
      'Bridal portfolio presentation',
      'Services and gallery layout',
      'Appointment enquiry experience',
      'WhatsApp-based booking enquiry flow',
    ],
    importantNote:
      'Customers fill in the appointment form, select their preferred date and time and provide their details. The website then opens WhatsApp with a prefilled message for the business owner, where the customer presses Send.',
    caseStudy: {
      objective:
        'Create a refined, trustworthy digital presence for a professional makeup artist that presents bridal artistry gracefully while making appointment enquiries effortless for prospective clients.',
      challenge:
        'Balancing a rich, photo-forward bridal gallery and detailed service tiers with a frictionless enquiry workflow—without imposing complex backend booking systems on a solo beauty studio.',
      process: [
        {
          step: '01 — Visual Direction & Palette',
          detail:
            'Established a warm ivory and muted gold editorial aesthetic inspired by luxury beauty houses to keep bridal photography as the visual centerpiece.',
        },
        {
          step: '02 — Portfolio & Service Architecture',
          detail:
            'Structured the page into clear narrative bands: hero portrait, artist story, signature beauty services, filterable bridal gallery, studio preview, and client enquiry.',
        },
        {
          step: '03 — WhatsApp Enquiry Integration',
          detail:
            'Built an appointment enquiry form that captures preferred date, time, and client details and formats them into a prefilled WhatsApp message ready for the customer to send.',
        },
      ],
      outcome:
        'Launched live at makeupbymuskan.com as a complete, responsive portfolio and direct WhatsApp enquiry experience tailored to the artist’s workflow.',
      highlights: [
        'Full end-to-end design & development using Lovable',
        'Dedicated bridal lookbook & signature services presentation',
        'Structured appointment form connecting directly to WhatsApp',
      ],
    },
  },
  {
    id: 'gollavalli-navya',
    number: '02',
    title: 'Gollavalli Navya',
    category: 'Personal Portfolio Website',
    shortTagline: 'Editorial CV-to-web transformation built, designed & deployed on Vercel.',
    description:
      "Designed, developed and deployed a complete personal portfolio website based on the client's CV and professional profile.",
    websiteUrl: 'https://gollavillinavya.vercel.app/',
    websiteLabel: 'gollavillinavya.vercel.app',
    accentTone: '#DC2626',
    surfaceTint: '#F4F2EE',
    mockupType: 'laptop-tabs',
    primaryImage: '/assets/gollavalli-navya/overview.jpg',
    galleryImages: [
      {
        src: '/assets/gollavalli-navya/overview.jpg',
        caption: '01 Overview — Structured operational profile and key campus leadership highlights',
        focusArea: 'full',
      },
      {
        src: '/assets/gollavalli-navya/experience.jpg',
        caption: '02 Relevant Experience — Card-based breakdown of roles and event logistics',
        focusArea: 'full',
      },
      {
        src: '/assets/gollavalli-navya/delegate-fit.jpg',
        caption: '03 Delegate Affairs Fit — Four operational pillars mapped to role requirements',
        focusArea: 'full',
      },
      {
        src: '/assets/gollavalli-navya/tailored-cv.jpg',
        caption: '04 Tailored CV — Printable one-page A4 layout integrated inside the web experience',
        focusArea: 'full',
      },
    ],
    tools: ['UI/UX Design', 'Frontend Development', 'Responsive Layout', 'Vercel'],
    contribution: [
      'Complete website design',
      'UI/UX design',
      'Website development',
      'Content organisation',
      'Responsive layout',
      'Deployment through Vercel',
    ],
    importantNote:
      'Completed the entire design, development and deployment. Personal contact details shown on the live client site are redacted in portfolio mockups.',
    caseStudy: {
      objective:
        "Transform the client's static CV and campus leadership background into a sharp, scannable, role-focused personal portfolio website hosted on Vercel.",
      challenge:
        'Organising dense academic, leadership, and event-operations details into a calm, authoritative layout where reviewers can navigate between high-level fit and a structured CV.',
      process: [
        {
          step: '01 — Content Architecture',
          detail:
            'Restructured raw CV material into four dedicated tabs: Overview, Relevant Experience, Delegate Affairs Fit, and Tailored CV.',
        },
        {
          step: '02 — Swiss-Grid Editorial UI',
          detail:
            'Crafted a crisp architectural grid aesthetic with bold contrast typography, sharp red accents, and clear operational pillar cards.',
        },
        {
          step: '03 — Responsive Build & Vercel Deployment',
          detail:
            'Developed the responsive web application and deployed the live production build via Vercel.',
        },
      ],
      outcome:
        'Delivered a complete, live personal portfolio at gollavillinavya.vercel.app covering end-to-end design, UI/UX structuring, coding, and cloud deployment.',
      highlights: [
        '100% end-to-end design, development, and Vercel deployment',
        '4-tab interactive information hierarchy from a traditional CV',
        'Privacy-respecting mockup presentation with redacted client contacts',
      ],
    },
  },
  {
    id: 'isc-study-notes',
    number: '03',
    title: 'ISC Study Notes',
    category: 'Entrepreneurship & Website Development',
    shortTagline: 'Founded a digital educational product venture with chapter-wise notes at ₹99.',
    description:
      'Founded a digital educational product business offering chapter-wise ISC Class 12 study notes.',
    websiteUrl: 'https://iscnotes-pro-hub.lovable.app',
    websiteLabel: 'iscnotes-pro-hub.lovable.app',
    accentTone: '#6366F1',
    surfaceTint: '#F1F2FA',
    mockupType: 'laptop-product',
    primaryImage: '/assets/isc-study-notes/landing.jpg',
    galleryImages: [
      {
        src: '/assets/isc-study-notes/landing.jpg',
        caption: 'Hero & Value Proposition — Dark editorial header focused on ISC Class 12 exam readiness',
        focusArea: 'top',
      },
      {
        src: '/assets/isc-study-notes/landing.jpg',
        caption: 'Product Presentation — Syllabus coverage, chapter list, and bundle breakdown',
        focusArea: 'middle',
      },
      {
        src: '/assets/isc-study-notes/landing.jpg',
        caption: 'Step-by-Step Workflow & FAQ — Clear fulfillment flow connected with Instamojo & WhatsApp',
        focusArea: 'bottom',
      },
    ],
    tools: ['Lovable', 'WhatsApp Business', 'Instamojo', 'Meta Ads', 'Carrd'],
    contribution: [
      'Founded the digital product business',
      'Created Economics and Partnership Accounts notes',
      'Independently designed and developed the entire landing page',
      'Established chapter-wise pricing at ₹99',
      'Used WhatsApp Business for the sales workflow',
      'Used Instamojo for digital product delivery',
      'Planned a Meta Ads sales campaign with a ₹100/day budget',
    ],
    importantNote:
      'Built and operated independently as a student digital-product initiative combining content creation, landing page development, payment delivery, and ad campaign planning.',
    caseStudy: {
      objective:
        'Build an accessible, exam-focused digital study resource for ISC Class 12 students covering Economics and Partnership Accounts, paired with a lean direct-to-student sales funnel.',
      challenge:
        'Designing a clear, trustworthy storefront that explains chapter coverage, simplifies digital delivery, and supports low-friction student purchases on a lean budget.',
      process: [
        {
          step: '01 — Product & Pricing Creation',
          detail:
            'Authored concise, exam-oriented study notes for Economics and Partnership Accounts and structured chapter-wise pricing at ₹99.',
        },
        {
          step: '02 — Landing Page Design & Build',
          detail:
            'Independently designed and built the landing page experience using Lovable (alongside Carrd exploration), highlighting syllabus clarity and FAQ guidance.',
        },
        {
          step: '03 — Commerce & Acquisition Setup',
          detail:
            'Connected WhatsApp Business for direct student enquiries, Instamojo for digital file delivery, and planned a Meta Ads campaign structured around a ₹100/day budget.',
        },
      ],
      outcome:
        'Established a complete end-to-end digital product workflow spanning content creation, web storefront development, automated delivery tooling, and paid acquisition planning.',
      highlights: [
        'Original Economics & Partnership Accounts study material',
        'Chapter-wise ₹99 digital product model',
        'Integrated Lovable landing page, WhatsApp Business & Instamojo',
      ],
    },
  },
  {
    id: 'chai-and-thali',
    number: '04',
    title: 'Chai & Thali',
    category: 'Social Media & Creative Management',
    shortTagline: '3-month creative direction, promotional graphics, brand identity & café menu design.',
    description:
      'Managed the café’s Instagram presence and creative direction during a three-month client engagement.',
    accentTone: '#F59E0B',
    surfaceTint: '#FDF5E6',
    mockupType: 'creative-deck',
    primaryImage: '/assets/chai-and-thali/storefront-brand.jpg',
    galleryImages: [
      {
        src: '/assets/chai-and-thali/storefront-brand.jpg',
        caption: 'Brand Identity & Storefront Showcase — Warm amber & espresso palette with café positioning',
        focusArea: 'full',
      },
      {
        src: '/assets/chai-and-thali/tea-time-poster.jpg',
        caption: 'Promotional Post — "It’s Always Tea Time" illustrated menu highlights',
        focusArea: 'full',
      },
      {
        src: '/assets/chai-and-thali/maggi-chai-combo.jpg',
        caption: 'Combo Creative — Maggi + Kulhad Chai promotional post for social feed',
        focusArea: 'full',
      },
      {
        src: '/assets/chai-and-thali/pasta-milkshake-showcase.jpg',
        caption: 'Signature Dishes Feature — Pasta, cold coffee & printed café menu identity',
        focusArea: 'full',
      },
      {
        src: '/assets/chai-and-thali/great-conversations.jpg',
        caption: 'Community Atmosphere Post — "Good Food, Great Conversations" hangout positioning',
        focusArea: 'full',
      },
      {
        src: '/assets/chai-and-thali/sip-happiness-chai.jpg',
        caption: 'Product Hero Creative — "Sip Happiness" warm kulhad chai campaign graphic',
        focusArea: 'full',
      },
    ],
    tools: ['Canva', 'Instagram', 'Brand Identity', 'Menu Design', 'Content Strategy'],
    contribution: [
      'Content planning',
      'Social media strategy and scheduling',
      'Designing promotional creatives',
      'Writing captions',
      'Publishing posts',
      'Creating and publishing stories',
      'Designing a brand identity sheet',
      'Designing the complete café menu card',
    ],
    importantNote:
      'Three-month client engagement featuring static promotional creatives, stories, brand identity sheet, and complete menu card design created in Canva.',
    caseStudy: {
      objective:
        'Give Chai & Thali Junction a cohesive, warm, and recognisable visual identity across both its physical café collateral and its Instagram feed.',
      challenge:
        'Creating consistent, appetite-appealing creatives across diverse offerings—from kulhad chai and Maggi combos to pasta and milkshakes—while maintaining clear local store information.',
      process: [
        {
          step: '01 — Brand Identity & Menu Card',
          detail:
            'Established a warm golden-yellow, espresso-brown, and cream visual system reflected across the brand identity sheet and complete café menu card.',
        },
        {
          step: '02 — Content Calendar & Copywriting',
          detail:
            'Planned recurring feed themes (combos, hangout ambience, daily brews), wrote captions, and scheduled posts and Instagram stories across three months.',
        },
        {
          step: '03 — Promotional Creative Production',
          detail:
            'Designed cohesive promotional posts in Canva pairing warm food photography and illustrations with consistent typography and storefront details.',
        },
      ],
      outcome:
        'Delivered a complete three-month Instagram creative suite, brand identity sheet, and full café menu design that unified the café’s visual storytelling.',
      highlights: [
        '6 showcased promotional & brand creatives from the live engagement',
        'Complete café menu card & brand identity sheet designed in Canva',
        'End-to-end 3-month Instagram planning, captions, posts & stories',
      ],
    },
  },
];

export const SUPPORTING_PROJECTS: SupportingProject[] = [
  {
    id: 'aarya',
    number: '05',
    title: 'Aarya',
    category: 'Portfolio UI/UX Template Design',
    description:
      'Designed an editorial scrapbook-inspired portfolio website template focused on tactile visual storytelling, layout rhythm, and UI/UX composition.',
    websiteUrl: 'https://my-pprtfoliotemplate.vercel.app/',
    image: '/assets/aarya/homepage.jpg',
    visualType: 'screenshot-scroll',
    tools: ['UI/UX Design', 'Visual Layout', 'Editorial Typography'],
    contribution: [
      'Designed the portfolio website template',
      'Worked on its UI/UX and visual layout',
    ],
    accuracyNote: 'Template UI/UX & visual layout design contribution (not full development or deployment).',
    caseStudy: {
      objective:
        'Design a warm, editorial personal portfolio template combining notebook/scrapbook visual metaphors with structured case study sections.',
      challenge:
        'Keeping rich textured imagery, polaroid cards, and multi-section storytelling legible and balanced across a long-form scrolling template.',
      process: [
        {
          step: '01 — Concept & Aesthetic',
          detail:
            'Paired deep burgundy book-cover visuals with warm parchment paper tones and clean editorial section dividers.',
        },
        {
          step: '02 — UI/UX Layout System',
          detail:
            'Structured Hero, Bio, Timeline, Selected Projects, Capabilities, FAQ, and Contact sections into a cohesive template flow.',
        },
      ],
      outcome:
        'Produced a complete portfolio UI/UX template design showcasing warm editorial contrast and modular section pacing.',
    },
  },
  {
    id: 'eduquest-ai',
    number: '06',
    title: 'EduQuest AI',
    category: 'UI/UX Design',
    description:
      'An educational technology concept focused on gamified learning and aligned with SDG 4 – Quality Education.',
    image: '/assets/eduquest-ai/landing.jpg',
    visualType: 'screenshot-scroll',
    tools: ['UI/UX Design', 'Interface Layout', 'Visual Design', 'SDG 4 Concept'],
    contribution: [
      'Application UI design',
      'Interface layout',
      'Visual design',
      'User experience and interface presentation',
    ],
    accuracyNote: 'Application UI/UX and visual interface presentation (not full application development).',
    caseStudy: {
      objective:
        'Design an approachable, motivating ed-tech interface concept supporting gamified learning aligned with UN SDG 4 – Quality Education.',
      challenge:
        'Presenting learner pathways, teacher empowerment modules, subject exploration, and SDG alignment clearly within one coherent visual language.',
      process: [
        {
          step: '01 — Information Hierarchy',
          detail:
            'Organised the interface around learner and educator journeys, step-by-step workflow cards, and subject exploration tiles.',
        },
        {
          step: '02 — Visual & Gamified UI',
          detail:
            'Designed clean high-contrast cards, clear progress indicators, and accessible color cues tailored to educational clarity.',
        },
      ],
      outcome:
        'Created a comprehensive UI/UX and visual presentation demonstrating how gamified digital learning interfaces can support SDG 4.',
    },
  },
  {
    id: 'tata-motors',
    number: '07',
    title: 'Tata Motors',
    category: 'Marketing Research & Customer Analysis',
    description:
      "An academic marketing study examining Tata Motors' marketing evolution and customer preferences through the analysis of 60 customer reviews.",
    visualType: 'research-timeline',
    tools: ['Marketing Research', 'Customer Review Analysis', 'Needs / Wants / Demand', 'Presentation'],
    contribution: [
      'Contributed to creating the five marketing evolution timelines',
      'Helped analyse 60 customer reviews',
      'Contributed to categorising customer insights into needs, wants and demand',
    ],
    accuracyNote: 'Collaborative academic group research project — contribution accurately scoped to timelines, review analysis, and categorisation.',
    caseStudy: {
      objective:
        "Trace Tata Motors' evolving marketing eras and evaluate real customer sentiment across 60 customer reviews using foundational marketing frameworks.",
      challenge:
        'Translating unstructured qualitative feedback from 60 customer reviews into clear marketing distinctions between Needs, Wants, and Demand.',
      process: [
        {
          step: '01 — Five Marketing Evolution Timelines',
          detail:
            'Contributed to mapping five distinct marketing evolution timelines across Tata Motors’ brand and product positioning.',
        },
        {
          step: '02 — 60 Customer Reviews Analysis',
          detail:
            'Helped review and code 60 customer reviews to identify recurring buyer motivations, expectations, and product perceptions.',
        },
        {
          step: '03 — Needs, Wants & Demand Categorisation',
          detail:
            'Contributed to structuring the qualitative review insights into core Needs, brand/feature Wants, and actionable Demand.',
        },
      ],
      outcome:
        'Delivered a structured academic marketing presentation linking historical brand evolution with structured customer-review insights.',
    },
  },
  {
    id: 'pepsi-vs-red-bull',
    number: '08',
    title: 'Pepsi vs Red Bull',
    category: 'Consumer Behaviour & Market Research',
    description:
      'A consumer research project exploring the factors influencing customer preferences between Pepsi and Red Bull.',
    visualType: 'comparison-study',
    tools: ['Google Forms', 'Consumer Interviews', 'Market Research', 'Presentation Design'],
    contribution: [
      'Designed and created the entire project presentation',
      'Created the Google Form questionnaire',
      'Reviewed interview videos',
      'Contributed to analysing Pepsi and Red Bull',
      'Helped interpret consumer preferences and brand-choice factors',
    ],
    accuracyNote: 'Exploratory consumer research study; findings reflect observed questionnaire and interview responses without over-generalisation.',
    caseStudy: {
      objective:
        'Understand the situational, perceptual, and lifestyle factors shaping consumer choice between a classic carbonated soft drink (Pepsi) and an energy beverage (Red Bull).',
      challenge:
        'Designing unbiased questionnaire items and synthesising mixed questionnaire and video-interview inputs into a clear visual narrative.',
      process: [
        {
          step: '01 — Questionnaire & Interview Review',
          detail:
            'Built the Google Form questionnaire to capture brand perception and consumption occasions, and reviewed recorded consumer interview videos.',
        },
        {
          step: '02 — Comparative Brand Analysis',
          detail:
            'Contributed to comparing Pepsi and Red Bull across positioning cues, functional expectations, and consumer brand-choice drivers.',
        },
        {
          step: '03 — Full Presentation Design',
          detail:
            'Designed and assembled the entire visual research presentation to communicate findings clearly and concisely.',
        },
      ],
      outcome:
        'Produced a complete consumer behaviour research deck highlighting key brand-preference drivers observed across the study.',
    },
  },
  {
    id: 'philips-lighting',
    number: '09',
    title: 'Philips Lighting',
    category: 'Independent Market Research',
    description:
      'An independent market research project exploring consumer preferences and purchasing behaviour regarding lighting products.',
    visualType: 'survey-study',
    tools: ['SurveyMonkey', 'Questionnaire Design', 'Data Collection', 'Insight Interpretation'],
    contribution: [
      'Independently created the SurveyMonkey questionnaire',
      'Structured the research questions',
      'Collected survey responses',
      'Analysed the responses and interpreted findings',
    ],
    accuracyNote: 'External SurveyMonkey link intentionally omitted until verified; no unverified survey metrics or fabricated charts displayed.',
    caseStudy: {
      objective:
        'Independently investigate how consumers evaluate, choose, and purchase residential lighting products using structured primary research.',
      challenge:
        'Formulating clear, logical survey questions in SurveyMonkey that capture purchasing criteria without leading respondents.',
      process: [
        {
          step: '01 — Questionnaire Architecture',
          detail:
            'Independently designed and structured the SurveyMonkey questionnaire covering product awareness, selection factors, and buying habits.',
        },
        {
          step: '02 — Primary Data Collection',
          detail:
            'Distributed the survey and gathered respondent submissions cleanly for structured review.',
        },
        {
          step: '03 — Analysis & Interpretation',
          detail:
            'Reviewed the collected survey responses to interpret key consumer preference patterns and purchasing considerations.',
        },
      ],
      outcome:
        'Completed an end-to-end independent primary research study from questionnaire design through response analysis.',
    },
  },
];

export const WHY_WORK_WITH_ME = [
  {
    number: '01',
    title: 'Creative & Visual Thinking',
    description:
      'I focus on creating thoughtful visual experiences that combine aesthetics, clarity and purpose.',
    iconKey: 'creative' as const,
  },
  {
    number: '02',
    title: 'Digital Execution',
    description:
      'From website design and development to social media management, I enjoy transforming ideas into working digital experiences.',
    iconKey: 'execution' as const,
  },
  {
    number: '03',
    title: 'AI-Powered Innovation',
    description:
      'I explore modern AI tools and creative technologies to improve workflows, experiment with ideas and build better digital solutions.',
    iconKey: 'ai' as const,
  },
];

export const JOURNEY_TIMELINE = {
  education: [
    {
      institution: 'Universal AI University',
      detail: 'BBA – Artificial Intelligence',
      period: 'Expected Graduation: 2029',
    },
    {
      institution: 'Sri Sri Academy',
      detail: 'ISC Class XII — 87.25%',
      period: 'ICSE Class X — 81.4%',
    },
  ],
  experience: [
    {
      role: 'ISC Study Notes',
      detail: 'Founder — Digital Product Business',
      period: 'Entrepreneurship & Web Development',
    },
    {
      role: 'Chai & Thali',
      detail: 'Social Media & Creative Management',
      period: '3-month client engagement',
    },
  ],
  leadership: [
    'Captain, CISCE District Volleyball Team',
    'Volleyball Captain, Sri Sri Academy',
    'Event Manager, University Sports Club Carnival',
    'Coordinated participants, logistics and a five-category badminton tournament across two evenings',
    'Organised an Independence Day 5K marathon',
    'Represented the university badminton team',
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'web-dev',
    number: '01',
    title: 'Website Design & Development',
    summary: 'Building responsive, interactive websites from concept to live cloud deployment.',
    skills: ['Lovable', 'Antigravity', 'Vercel', 'Webflow', 'Carrd', 'Three.js', 'GSAP'],
  },
  {
    id: 'ui-ux',
    number: '02',
    title: 'UI/UX & Creative Design',
    summary: 'Designing clear visual systems, brand identities, and story-driven interfaces.',
    skills: [
      'UI/UX Design',
      'Website Layout Design',
      'Canva',
      'Visual Storytelling',
      'Brand Identity Design',
      'Creative Direction',
    ],
  },
  {
    id: 'marketing',
    number: '03',
    title: 'Digital Marketing',
    summary: 'Connecting brand storytelling with structured content, campaigns, and customer workflows.',
    skills: [
      'Social Media Management',
      'Content Planning',
      'Meta Ads',
      'WhatsApp Business',
      'Digital Marketing',
      'Market Research',
    ],
  },
  {
    id: 'ai-prod',
    number: '04',
    title: 'AI & Productivity',
    summary: 'Applying modern generative AI workflows and analytical tools to move faster with intent.',
    skills: ['ChatGPT', 'Claude', 'Generative AI Workflows', 'Orange Data Mining'],
  },
  {
    id: 'research',
    number: '05',
    title: 'Research & Analysis',
    summary: 'Designing primary questionnaires and translating qualitative & quantitative data into clarity.',
    skills: [
      'Survey Design',
      'SurveyMonkey',
      'PESTEL Analysis',
      'SWOT Analysis',
      'Customer Journey Mapping',
      'Excel',
      'PowerPoint',
      'Word',
    ],
  },
];

export const TOOLS_LIST = [
  { name: 'ChatGPT', tag: 'AI Workflow' },
  { name: 'Claude', tag: 'AI Reasoning' },
  { name: 'Canva', tag: 'Visual Design' },
  { name: 'Lovable', tag: 'Web Builder' },
  { name: 'Antigravity', tag: 'Agentic Dev' },
  { name: 'Vercel', tag: 'Deployment' },
  { name: 'Webflow', tag: 'Visual Web' },
  { name: 'Three.js', tag: '3D WebGL' },
  { name: 'GSAP', tag: 'Motion' },
  { name: 'SurveyMonkey', tag: 'Research' },
];

export const CERTIFICATIONS = [
  {
    title: 'Claude 101 & Generative AI Mastermind',
    issuer: 'Outskill',
    focus: 'Generative AI Workflows & Prompt Architecture',
  },
  {
    title: 'B10X AI Tools Workshop',
    issuer: 'B10X',
    focus: 'Applied AI Productivity & Digital Execution',
  },
  {
    title: 'Economics of Capital Markets',
    issuer: 'edX',
    focus: 'Financial Markets & Economic Foundations',
  },
];

export const COLLABORATION_CATEGORIES = [
  {
    id: 'web',
    label: 'Web Design & Build',
    heading: 'End-to-End Portfolio & Business Websites',
    summary:
      'Collaborating directly with creators, professionals, and small businesses to translate raw ideas or CVs into structured, responsive websites deployed online.',
    projects: ['Makeup with Muskan', 'Gollavalli Navya', 'ISC Study Notes'],
  },
  {
    id: 'brand',
    label: 'Social & Creative',
    heading: 'Brand Identity, Menu & Social Direction',
    summary:
      'Partnering on multi-month social media management, promotional graphics, visual identity sheets, and printed collateral designed to feel cohesive and local-ready.',
    projects: ['Chai & Thali Junction'],
  },
  {
    id: 'uiux',
    label: 'UI/UX Concepts',
    heading: 'Interface Exploration & Concept Design',
    summary:
      'Crafting thoughtful UI/UX templates and educational product concepts focused on hierarchy, visual storytelling, and clear user journeys.',
    projects: ['Aarya Portfolio Template', 'EduQuest AI (SDG 4)'],
  },
  {
    id: 'research',
    label: 'Market Research',
    heading: 'Consumer Insights & Structured Analysis',
    summary:
      'Working independently and in academic teams to design surveys, review customer feedback, map brand evolution, and structure insights clearly.',
    projects: ['Tata Motors Study', 'Pepsi vs Red Bull', 'Philips Lighting'],
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What kind of projects do you work on?',
    answer:
      'I work on website development, portfolio websites, UI/UX design, social media management, creative design and digital marketing projects.',
  },
  {
    question: 'What tools do you use?',
    answer:
      'I work with tools such as Lovable, Antigravity, Canva, Vercel, Webflow, ChatGPT and Claude, depending on the project.',
  },
  {
    question: 'Do you develop complete websites?',
    answer:
      'Yes. I work on website design and development, from planning the layout and user experience to building and deploying the final website, depending on the project scope.',
  },
  {
    question: 'Do you work on social media projects?',
    answer:
      'Yes. I have experience managing social media content, designing promotional creatives, planning content and creating visual brand assets.',
  },
  {
    question: 'Are you available for freelance projects?',
    answer:
      "I'm open to discussing suitable freelance opportunities, creative collaborations and digital projects.",
  },
];
