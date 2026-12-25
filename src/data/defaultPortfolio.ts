import type { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  profile: {
    name: 'Rishika Chourey',
    role: 'Full-Stack Web Developer & Freelance Designer',
    heroKicker: 'Freelance Web Developer · React.js, PHP & E-Commerce',
    heroHeadline: 'Websites and online stores built to convert clients.',
    heroSummary:
      'I design and build fast, mobile-ready websites, custom PHP & CodeIgniter 3 web apps, React.js interfaces, WordPress business sites, and Shopify e-commerce stores ready for real customers.',
    location: 'Madhya Pradesh, India · Available Worldwide',
    availability: 'Open for new client projects',
    yearsExperience: '3+',
    responseTime: '24h',
    phone: '+91 98765 43210',
    whatsapp: '+91 98765 43210',
    email: 'rishikachourey2001@gmail.com',
    heroImage: '/src/assets/images/hero_developer_studio_1798023920423.jpg',
    isPhonePlaceholder: true,
  },
  projects: [
    {
      id: 'shareowheels',
      title: 'ShareoWheels',
      url: 'https://shareowheels.com/',
      category: 'Web Apps',
      year: '2025',
      clientType: 'Mobility & Smart Parking Platform',
      shortDescription:
        'A smart carpooling and QR-based parking management web platform built for everyday commuters to publish rides, share costs, and resolve parking issues fast.',
      fullDescription:
        'ShareoWheels brings everyday ride sharing and instant QR parking alerts together in one clean web experience. The platform is structured for quick mobile access so commuters can book or publish rides smoothly and vehicle owners can stay reachable without exposing personal numbers.',
      techStack: ['React.js', 'PHP', 'Responsive UI', 'REST API'],
      highlights: [
        'Ride publishing and booking flow tailored for mobile commuters',
        'QR-based parking assistance experience with clear call-to-action paths',
        'Fast-loading landing architecture designed for high conversion',
      ],
      image: '/src/assets/images/share0wheels.jpg',
      featured: true,
    },
    {
      id: 'bojotech',
      title: 'BojoTech Solutions',
      url: 'https://www.bojotech.com/',
      category: 'Business Sites',
      year: '2025',
      clientType: 'IT Services & Software Company',
      shortDescription:
        'Corporate website for an IT services and technology firm specializing in custom software, cloud solutions, mobile apps, and AI consulting.',
      fullDescription:
        'Designed and structured to showcase BojoTech Solutions as a credible software engineering partner for startups and enterprises. Features clean service navigation, responsive layout across devices, and clear lead-generation entry points for consultation inquiries.',
      techStack: ['React.js', 'PHP', 'SEO Setup', 'Lead Forms'],
      highlights: [
        'Structured service showcase for software, cloud, and mobile offerings',
        'Clear client inquiry flow to turn visitors into qualified leads',
        'Mobile-first performance and clean typographic hierarchy',
      ],
      image: '/src/assets/images/bojo.jpg',
    },
    {
      id: 'screenbros',
      title: 'ScreenBros Services',
      url: 'https://www.screenbros.in/web/',
      category: 'PHP & CodeIgniter',
      year: '2024',
      clientType: 'Device Financing & Retail Tech',
      shortDescription:
        'Web portal for a retail technology platform offering electronic device financing workflows and security solutions across retail networks.',
      fullDescription:
        'Built for ScreenBros Services Private Limited in Indore to clearly explain device financing programs, partner onboarding, and security software for mobile retailers. Clean sections help business owners quickly grasp product benefits and connect with the sales team.',
      techStack: ['Core PHP', 'CodeIgniter 3', 'MySQL', 'Bootstrap'],
      highlights: [
        'Partner-focused presentation for retail electronics stores',
        'Structured backend-ready contact and onboarding workflows',
        'Reliable cross-browser layout built on PHP architecture',
      ],
      image: '/src/assets/images/screenbros.jpg',
    },
    {
      id: 'kristy-enterprises',
      title: 'Kristy Enterprises',
      url: 'https://www.kristyenterprises.co.in/',
      category: 'Business Sites',
      year: '2024',
      clientType: 'Enterprise Web & IT Consulting',
      shortDescription:
        'Professional company website showcasing enterprise web solutions, mobile app capabilities, UI/UX design, and IT consulting services.',
      fullDescription:
        'Kristy Enterprises needed a polished online presence reflecting their software product development and consulting strengths. The site organizes services clearly with approachable navigation, direct contact triggers, and crisp visual balance across desktop and mobile screens.',
      techStack: ['WordPress', 'PHP', 'Responsive UI', 'Contact Flow'],
      highlights: [
        'Executive-ready layout presenting web, mobile, and consulting lines',
        'Easy-to-update content structure for service additions',
        'Optimized section flow built for quick client discovery',
      ],
      image: '/src/assets/images/kristy.jpg',
    },
    {
      id: 'om-creation',
      title: 'Om Creation',
      url: 'https://omcreation.in/',
      category: 'E-Commerce',
      year: '2025',
      clientType: 'Handcrafted Lifestyle Store',
      shortDescription:
        'Online storefront showcasing handcrafted eco-friendly jute baskets, artisan home decor, and curated gift items with smooth catalog browsing.',
      fullDescription:
        'Om Creation brings artisan-made lifestyle goods and eco-friendly gifting to online buyers. The storefront focuses on clean product presentation, simple mobile shopping journeys, and fast browsing so collections feel warm, trustworthy, and effortless to order.',
      techStack: ['Shopify', 'E-Commerce', 'WordPress', 'Payment Ready'],
      highlights: [
        'Clean visual catalog tailored for handcrafted and gifting products',
        'Mobile-optimized product discovery and inquiry checkout paths',
        'Simple inventory and collection management for the store owner',
      ],
      image: '/src/assets/images/omcreation.jpg',
    },
  ],
  services: [
    {
      id: 'landing-portfolio',
      index: '01',
      title: 'Landing Pages & Portfolios',
      description:
        'Sharp, mobile-first single-page websites and personal portfolios designed to present your work clearly and turn visitors into WhatsApp, call, or email inquiries.',
      deliverables: 'Custom UI, responsive build, contact form & WhatsApp integration',
      startingTimeline: '5–10 days',
    },
    {
      id: 'ecommerce-shopify',
      index: '02',
      title: 'E-Commerce & Shopify Stores',
      description:
        'Complete online stores with structured catalogs, product variants, cart and checkout setup, and clean mobile shopping flows ready to take orders.',
      deliverables: 'Store setup, catalog layout, payment & shipping integration',
      startingTimeline: '2–3 weeks',
    },
    {
      id: 'php-codeigniter',
      index: '03',
      title: 'PHP, Core PHP & CodeIgniter 3',
      description:
        'Reliable dynamic websites, admin dashboards, lead management systems, and custom business portals built on clean Core PHP or CodeIgniter 3 MVC architecture.',
      deliverables: 'Database design, admin panel, secure CRUD & deployment',
      startingTimeline: '2–4 weeks',
    },
    {
      id: 'react-web-apps',
      index: '04',
      title: 'React.js Web Applications',
      description:
        'Interactive, fast-loading frontend interfaces and modern web apps crafted with React.js, reusable components, and smooth transitions across every screen size.',
      deliverables: 'Component architecture, API integration & speed tuning',
      startingTimeline: '2–4 weeks',
    },
    {
      id: 'wordpress-sites',
      index: '05',
      title: 'WordPress Business Websites',
      description:
        'Easy-to-manage corporate and service websites built with WordPress so your team can update text, pages, blogs, and images anytime without coding.',
      deliverables: 'Custom theme setup, SEO basics, speed & mobile optimization',
      startingTimeline: '1–2 weeks',
    },
  ],
  skills: [
    {
      id: 'react',
      name: 'React.js',
      group: 'Frontend',
      summary: 'Interactive landing pages, reusable UI components, and fast SPA experiences.',
    },
    {
      id: 'php',
      name: 'PHP',
      group: 'Backend',
      summary: 'Server-side web applications, form handlers, APIs, and dynamic database sites.',
    },
    {
      id: 'core-php',
      name: 'Core PHP',
      group: 'Backend',
      summary: 'Lightweight custom portals, MySQL integrations, and tailored business logic.',
    },
    {
      id: 'codeigniter-3',
      name: 'CodeIgniter 3',
      group: 'Backend',
      summary: 'Structured MVC web apps, admin panels, authentication, and scalable backends.',
    },
    {
      id: 'wordpress',
      name: 'WordPress',
      group: 'CMS & Commerce',
      summary: 'Editable corporate sites, custom themes, plugin setup, and SEO-friendly pages.',
    },
    {
      id: 'shopify',
      name: 'Shopify',
      group: 'CMS & Commerce',
      summary: 'Conversion-focused storefronts, product collections, and smooth checkout setups.',
    },
    {
      id: 'ecommerce',
      name: 'E-Commerce',
      group: 'CMS & Commerce',
      summary: 'End-to-end online stores with catalogs, payment flows, and mobile UX.',
    },
    {
      id: 'landing-portfolio-skill',
      name: 'Landing & Portfolio',
      group: 'Frontend',
      summary: 'High-impact personal and client showcase sites built for direct inquiries.',
    },
  ],
};

export const PROJECT_CATEGORIES = [
  'All',
  'Web Apps',
  'Business Sites',
  'E-Commerce',
  'PHP & CodeIgniter',
] as const;

export const MARQUEE_ITEMS = [
  'React.js',
  'PHP',
  'Core PHP',
  'CodeIgniter 3',
  'WordPress',
  'Shopify',
  'E-Commerce Stores',
  'Landing Pages',
  'Portfolio Websites',
];
