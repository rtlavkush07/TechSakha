import { ServiceModule, PortfolioProject, Testimonial, TechnologyItem } from '../types';

export const SERVICE_MODULES: ServiceModule[] = [
  {
    id: 'web-engineering',
    number: '01',
    title: 'Website Design & Full-Stack Development',
    tagline: 'Modern, high-performance web applications built for conversion',
    description: 'We craft responsive, ultra-fast web architectures from custom corporate portals and headless CMS to high-converting interactive web platforms. Built with modern React, Next.js, and TypeScript with 95+ Google Lighthouse scores guaranteed.',
    category: 'web',
    keyFeatures: [
      'Tailored UI/UX designed in Figma with bespoke component design systems',
      'Mobile-first responsive architecture tested across 30+ physical device viewports',
      'Core Web Vitals optimization (<1.2s First Contentful Paint)',
      'Enterprise security, SSL enforcement, and automated daily backups',
      'Headless CMS integration (Sanity, Strapi, WordPress Headless, or custom)'
    ],
    deliverables: [
      'Full Source Code & Repository Ownership',
      'Figma Design Tokens & Style Guide',
      'Admin Content Management Dashboard',
      'Google Analytics 4 & Meta Pixel Setup',
      '60 Days Post-Deployment Warranty & Support'
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    estimatedTimeline: '2 - 4 Weeks',
    featuredMetric: {
      value: '99.4%',
      label: 'Core Web Vitals passing rate across client audits'
    },
    sampleWorkName: 'OmniGlobal Corporate Hub & High-Speed Portals',
    badge: 'Flagship Service'
  },
  {
    id: 'custom-software-erp',
    number: '02',
    title: 'Custom Software & Enterprise ERP/CRM',
    tagline: 'Automate complex operational workflows and eliminate manual bottlenecks',
    description: 'TechSakha engineers end-to-end software ecosystems, including our flagship Vedmarg EdTech ERP and custom ERP/CRM platforms for institutions, manufacturers, and logistics enterprises. We digitize invoicing, inventory, attendance, and reporting into unified portals.',
    category: 'software',
    keyFeatures: [
      'Role-Based Access Control (RBAC) with granular admin, staff, and customer roles',
      'Automated accounting, GST invoice generation, and financial ledger tracking',
      'Direct WhatsApp Business API and SMS notification gateways',
      'Biometric hardware integration and smart RFID/QR attendance tracking',
      'Automated PDF report generators and real-time analytical executive dashboards'
    ],
    deliverables: [
      'Multi-tenant Cloud Architecture or Dedicated On-Premises Server Setup',
      'Automated Database Backup and Failover Protocols',
      'REST & GraphQL Internal API Documentation',
      'Staff Training Sessions & User Manuals',
      '24/7 SLA Technical Maintenance Agreement'
    ],
    techStack: ['Python', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
    estimatedTimeline: '4 - 10 Weeks',
    featuredMetric: {
      value: '4.2x',
      label: 'Operational speedup in billing and administration'
    },
    sampleWorkName: 'Vedmarg School & College ERP Ecosystem',
    badge: 'Proprietary IP'
  },
  {
    id: 'mobile-app-development',
    number: '03',
    title: 'Native & Cross-Platform Mobile Apps',
    tagline: 'Intuitive iOS & Android apps with offline capability and sub-second latency',
    description: 'We develop native iOS/Android and cross-platform Flutter/React Native applications engineered for smooth gestures, fluid 60fps animations, biometric authentication, and offline data synchronization.',
    category: 'mobile',
    keyFeatures: [
      'Zero-latency native gesture response and micro-interactions',
      'Offline-first SQLite/Room persistence with auto-sync when online',
      'Biometric authentication (FaceID, Fingerprint) and hardware encryption',
      'Real-time push notifications via Firebase Cloud Messaging & APNs',
      'In-app purchases, Razorpay, Stripe, and UPI deep-linking integrations'
    ],
    deliverables: [
      'Production-Ready App Store & Google Play Store Submission',
      'Clean Modular Architecture with BLoC / Redux pattern',
      'Automated CI/CD build scripts',
      'Crashlytics & Event Tracking telemetry',
      'App Store Optimization (ASO) initial package'
    ],
    techStack: ['Flutter', 'React Native', 'Kotlin', 'Swift', 'Firebase', 'GraphQL'],
    estimatedTimeline: '4 - 8 Weeks',
    featuredMetric: {
      value: '4.8 ★',
      label: 'Average App Store rating across 150k+ active installs'
    },
    sampleWorkName: 'CarePulse Telemedicine & School Parent Portal Apps'
  },
  {
    id: 'performance-digital-marketing',
    number: '04',
    title: 'Performance Digital Marketing & SEO',
    tagline: 'Data-driven customer acquisition pipelines with measurable return on ad spend',
    description: 'Grow your business with disciplined, transparent digital growth campaigns. TechSakha designs and executes precision PPC campaigns (Google Ads, Meta Ads), programmatic SEO, and conversion rate optimization to turn clicks into paying customers.',
    category: 'marketing',
    keyFeatures: [
      'Technical SEO audits, schema markup, and on-page semantic architecture',
      'Google Search, Display & Performance Max ad campaign structure',
      'Meta (Facebook & Instagram) retargeting and lookalike audience models',
      'Local SEO & Google Business Profile (GMB) rank elevation',
      'Transparent weekly KPI dashboards with direct cost-per-lead attribution'
    ],
    deliverables: [
      'Complete Keyword Matrix & Competitive Gap Analysis',
      'A/B Tested High-Converting Landing Page Copy & Creative Assets',
      'Custom Looker Studio Real-Time Analytics Dashboard',
      'Negative Keyword Lists and Ad Spend Waste Elimination',
      'Bi-Weekly Strategic Growth Review Meetings'
    ],
    techStack: ['Google Ads', 'Meta Ads Manager', 'Ahrefs', 'Semrush', 'Looker Studio', 'GA4'],
    estimatedTimeline: 'Ongoing Sprint (Monthly)',
    featuredMetric: {
      value: '+185%',
      label: 'Average increase in verified qualified inbound leads'
    },
    sampleWorkName: 'B2B Manufacturing & Healthcare Acquisition Engines'
  },
  {
    id: 'google-360-virtual-tour',
    number: '05',
    title: '360° Google Virtual Tour & Media',
    tagline: 'Google Street View Trusted Agency certified virtual walkthroughs',
    description: 'As an officially recognized Google Street View Trusted Agency, TechSakha produces immersive 8K panoramic 360° tours for schools, colleges, manufacturing plants, luxury showrooms, restaurants, and hospitals. Walk prospective clients through your premises 24/7.',
    category: 'media',
    keyFeatures: [
      'Certified HDR 8K 360-degree panoramic spatial photography',
      'Official direct publishing to Google Maps & Google Street View profiles',
      'Custom interactive website virtual tour embeds with clickable hotspots',
      'Integrated contact forms, floor plans, and video embeds inside the tour',
      'VR headset compatible walkthroughs for exhibitions and remote sales'
    ],
    deliverables: [
      'Google Maps Verified Spatial Street View Tour Integration',
      'Standalone HTML5 Self-Hosted Interactive Web Tour Player',
      'High-Resolution Still Architectural Photography Portfolio',
      'Floor Plan Navigation Minimap Integration',
      'Perpetual commercial usage and hosting rights'
    ],
    techStack: ['Google Street View API', 'Three.js / WebGL', 'HDR 8K Spatial Rig', 'Matterport', 'Pano2VR'],
    estimatedTimeline: '1 - 2 Weeks',
    featuredMetric: {
      value: '2.4x',
      label: 'Higher customer dwell time on Google Business listing'
    },
    sampleWorkName: 'Apex Precision Plant & University Campus 360 Walkthroughs',
    badge: 'Google Certified'
  },
  {
    id: 'ecommerce-solutions',
    number: '06',
    title: 'E-Commerce Architecture & Portals',
    tagline: 'Secure, high-converting digital storefronts tailored for scale',
    description: 'Whether expanding a direct-to-consumer brand or streamlining B2B wholesale orders, TechSakha builds custom e-commerce engines, Shopify Plus storefronts, and WooCommerce architectures with instant checkout, ERP inventory sync, and multi-currency support.',
    category: 'web',
    keyFeatures: [
      'Frictionless 1-step checkout flow optimized for mobile cart conversions',
      'Multi-currency, dynamic regional pricing, and international tax calculations',
      'Automated inventory reconciliation with backend ERP or physical warehouse',
      'Integrated payment gateways (Stripe, Razorpay, Cashfree, PayPal)',
      'Automated abandoned cart recovery workflows via SMS & WhatsApp'
    ],
    deliverables: [
      'Fully Responsive Storefront with Product Management Dashboard',
      'Payment Gateway Sandbox and Live Certification',
      'Automated Shipping Partner API Integrations (Shiprocket, Delhivery, DHL)',
      'Customer Loyalty Points and Discount Voucher Engine',
      'Product Schema Markup for Google Shopping Rich Snippets'
    ],
    techStack: ['Shopify Plus', 'WooCommerce', 'Next.js Commerce', 'Tailwind', 'Stripe', 'Razorpay'],
    estimatedTimeline: '3 - 6 Weeks',
    featuredMetric: {
      value: '3.6%',
      label: 'Average store checkout conversion rate (vs 1.8% industry avg)'
    },
    sampleWorkName: 'Kavya Fine Gems & Organic Organica Global Store'
  },
  {
    id: 'brand-identity-design',
    number: '07',
    title: 'Brand Identity & Design Systems',
    tagline: 'Visual craftsmanship that commands authority and builds trust',
    description: 'Transform how clients perceive your brand. TechSakha crafts comprehensive brand identity systems, from precision vector logos and corporate typography standards to complete design systems, product packaging, and corporate marketing collateral.',
    category: 'design',
    keyFeatures: [
      'Comprehensive vector logo mark with responsive lockups for icon, horizontal, and vertical uses',
      'Complete typography scale, color token variables, and aesthetic guidelines',
      'Corporate stationery suite (business cards, letterheads, invoice templates, email signatures)',
      'Social media master kit with editable Figma templates for posts, banners, and carousels',
      'Production-ready print files with Pantone color matching'
    ],
    deliverables: [
      'Master Brand Identity Guidelines Manual (PDF & Figma)',
      'Vector Asset Package (SVG, EPS, PDF, PNG with transparent alpha)',
      'Complete Font Licensing & Pairing Guide',
      'Pitch Deck & Commercial Presentation Template',
      'Full Intellectual Property Rights Transfer'
    ],
    techStack: ['Figma', 'Adobe Illustrator', 'Photoshop', 'After Effects', 'Design Tokens'],
    estimatedTimeline: '1 - 3 Weeks',
    featuredMetric: {
      value: '100%',
      label: 'Vector master assets with complete copyright transfer'
    },
    sampleWorkName: 'Finova Capital & EduSpark Identity System'
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'vedmarg-erp',
    title: 'Vedmarg EdTech Cloud ERP Platform',
    client: 'Educational Institutions Network',
    category: 'erp',
    categoryLabel: 'Enterprise ERP & Mobile App',
    year: '2024',
    summary: 'A cloud-based school and college management system deployed across 180+ institutions, digitizing attendance, fees, exams, and parent communications.',
    challenge: 'Educational institutions were struggling with disparate paper logs, high rates of fee defaults, manual attendance roll calls taking 20% of class time, and lack of parent visibility.',
    solution: 'Engineered a unified multi-tenant SaaS platform featuring automated fee invoicing via SMS/WhatsApp, RFID & biometric attendance sync, automated report card compilation, and a native Flutter mobile app for parents.',
    results: [
      { metric: '180+', description: 'Schools and colleges running on the platform daily' },
      { metric: '94%', description: 'Fee recovery within first 10 days of the month' },
      { metric: '3.5 hrs', description: 'Administrative staff time saved per day per branch' }
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Flutter', 'Redis', 'AWS EC2'],
    clientQuote: {
      text: 'TechSakha transformed our administrative chaos into a silent, clockwork machine. The parent app eliminated 80% of routine front-office phone calls within the first week of deployment.',
      author: 'Dr. R. K. Sharma',
      role: 'Director, St. Xavier Academy Group'
    }
  },
  {
    id: 'apex-industrial-360',
    title: 'Apex Heavy Engineering 360° Facility Tour',
    client: 'Apex Industrial Corporation',
    category: 'virtual-tour',
    categoryLabel: 'Google 360° Virtual Tour & Web',
    year: '2024',
    summary: 'Official Google Street View Trusted Agency 8K virtual walkthrough of an 80,000 sq ft manufacturing plant for global automotive tier-1 OEM audits.',
    challenge: 'Overseas procurement officers needed to inspect cleanroom fabrication standards and machinery before awarding multimillion-dollar supply contracts, but travel restrictions were delaying decisions by months.',
    solution: 'Captured and engineered an ultra-high-definition HDR 8K panoramic tour integrated directly into Google Street View and an interactive web portal with clickable machine specification cards, compliance certifications, and live inquiry links.',
    results: [
      { metric: '+210%', description: 'Increase in overseas procurement inquiries' },
      { metric: '4.8 min', description: 'Average executive inspection dwell time per session' },
      { metric: '100%', description: 'Google Street View verified business listing' }
    ],
    technologies: ['Google Street View API', 'Three.js', 'Matterport', 'Pano2VR', 'WebGL'],
    clientQuote: {
      text: 'Having our entire 80,000 sq ft facility available on Google Street View with interactive hotspots allowed European auditors to verify our robotics floor and approve our contract without a 6-month delay.',
      author: 'Sunil Varma',
      role: 'VP Global Operations, Apex Industrial'
    }
  },
  {
    id: 'carepulse-health',
    title: 'CarePulse Telemedicine & Prescription Engine',
    client: 'CarePulse Healthcare Pvt Ltd',
    category: 'mobile',
    categoryLabel: 'Mobile App & Cloud API',
    year: '2023',
    summary: 'End-to-end HIPAA-ready mobile application enabling verified doctor consultations, encrypted video calls, and automated e-prescriptions with chemist dispatch.',
    challenge: 'Patients in Tier-2 and Tier-3 cities had difficulty accessing certified specialist doctors, while doctors lacked a compliant platform to conduct video consultations and issue legal digital prescriptions.',
    solution: 'Designed and deployed dual iOS & Android applications with integrated WebRTC video streams, calendar appointment booking, Razorpay payment gateway, and digitally signed medical records.',
    results: [
      { metric: '140k+', description: 'Active patient consultations successfully completed' },
      { metric: '4.9 ★', description: 'Rating across Google Play and iOS App Store' },
      { metric: '<30s', description: 'Average doctor matching and connection time' }
    ],
    technologies: ['Flutter', 'Node.js', 'WebRTC', 'MongoDB', 'AWS S3', 'Razorpay'],
    clientQuote: {
      text: 'TechSakha did not just write code; they understood healthcare workflows and HIPAA nuances. Our app runs flawlessly even on low-bandwidth 4G connections in rural areas.',
      author: 'Dr. Ananya Sen',
      role: 'Chief Medical Officer, CarePulse'
    }
  },
  {
    id: 'omnicart-luxury',
    title: 'Kavya Fine Jewels Global Headless E-Commerce',
    client: 'Kavya Luxury Group',
    category: 'ecommerce',
    categoryLabel: 'Headless E-Commerce & Web',
    year: '2024',
    summary: 'Bespoke ultra-fast jewelry digital flagship store with 3D product viewports, real-time gold rate recalculation, and multi-currency checkout.',
    challenge: 'The client existing WooCommerce store was sluggish (5.8s load times), causing an 82% mobile drop-off rate and frequent checkout crashes during festive sales.',
    solution: 'Re-architected the store using Next.js Headless architecture paired with a customized Shopify backend, instant search indexing, and real-time live gold spot pricing algorithms.',
    results: [
      { metric: '0.9s', description: 'Average page load speed across mobile devices' },
      { metric: '+165%', description: 'Online checkout revenue growth in 90 days' },
      { metric: '-48%', description: 'Drop in abandoned cart rates with 1-click checkout' }
    ],
    technologies: ['Next.js', 'Shopify Storefront API', 'TypeScript', 'Tailwind CSS', 'Stripe'],
    clientQuote: {
      text: 'Our sales surged within two months of launch. The lightning speed and premium feel give our high-ticket jewelry buyers the exact luxury experience they expect.',
      author: 'Meenakshi Singhania',
      role: 'Creative Director, Kavya Jewels'
    }
  },
  {
    id: 'precision-fleet',
    title: 'TransLogix Fleet Management & Dispatch Console',
    client: 'TransLogix Freight Logistics',
    category: 'web',
    categoryLabel: 'Custom SaaS & Real-Time Dashboard',
    year: '2023',
    summary: 'Centralized telematics and route optimization platform monitoring 420+ interstate trucks with geofencing, fuel tracking, and driver compliance.',
    challenge: 'Logistics dispatchers were managing 400+ trucks via disconnected phone calls, suffering from unauthorized fuel theft and frequent transit delays.',
    solution: 'Built an enterprise web control console with live WebSocket telemetry, automated GPS geofencing alerts, driver duty cycle logs, and automated trip expense settlement.',
    results: [
      { metric: '420+', description: 'Commercial vehicles tracked simultaneously in real time' },
      { metric: '18%', description: 'Reduction in overall monthly diesel consumption' },
      { metric: '350 hrs', description: 'Dispatcher operational hours saved every month' }
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebSockets', 'Google Maps Fleet API'],
    clientQuote: {
      text: 'The ROI on this platform was evident in the first quarter alone. TechSakha delivered a military-grade dispatch console that handles our peak interstate rushes without a single hiccup.',
      author: 'Vikram Choudhary',
      role: 'Managing Director, TransLogix Freight'
    }
  }
];

export const TECH_STACK: TechnologyItem[] = [
  { name: 'React & Next.js', category: 'frontend', description: 'Server-side rendered, SEO-optimized web frontends with fluid client state.' },
  { name: 'TypeScript', category: 'frontend', description: 'End-to-end type safety eliminating runtime bugs across client and server.' },
  { name: 'Tailwind CSS', category: 'frontend', description: 'Modern atomic styling system for lightweight, responsive, accessible layouts.' },
  { name: 'Node.js & Express', category: 'backend', description: 'High-throughput asynchronous REST & GraphQL APIs engineered for microservices.' },
  { name: 'Python & FastAPI', category: 'backend', description: 'Robust computational backend for automated data processing and enterprise logic.' },
  { name: 'PostgreSQL', category: 'database', description: 'ACID-compliant relational database engine for mission-critical institutional data.' },
  { name: 'Redis', category: 'database', description: 'Sub-millisecond in-memory caching and session synchronization.' },
  { name: 'Flutter', category: 'mobile', description: 'Single codebase multiplatform mobile applications with native 60fps rendering.' },
  { name: 'Kotlin & Swift', category: 'mobile', description: 'Direct native Android and iOS development for deep hardware integrations.' },
  { name: 'Docker & Kubernetes', category: 'cloud', description: 'Containerized deployment infrastructure ensuring identical dev and prod environments.' },
  { name: 'AWS & Google Cloud', category: 'cloud', description: 'Scalable cloud serverless architecture, S3 storage, and global CDN delivery.' },
  { name: 'Google Ads & GA4', category: 'marketing', description: 'Conversion tracking, multi-touch attribution, and algorithmic bidding.' }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    author: 'Er. Sandeep Mittal',
    role: 'Chairman',
    company: 'Mittal Engineering Group',
    location: 'Delhi NCR, India',
    rating: 5,
    projectType: 'Enterprise ERP & Corporate Portal',
    quote: 'TechSakha built our entire enterprise resource management system from scratch. What impressed us most was their transparency—daily sprint commits, weekly staging demos, and delivery precisely on schedule.',
    outcome: '+320% internal workflow efficiency and zero server downtime over 24 months.'
  },
  {
    id: 't-2',
    author: 'Priya Rajvansh',
    role: 'Head of Marketing',
    company: 'Natura Bio-Sciences',
    location: 'Mumbai, India',
    rating: 5,
    projectType: 'Performance PPC & SEO Growth',
    quote: 'Our previous agency spent months giving us vanity metrics. TechSakha rebuilt our search ad funnels and within 60 days, our cost per qualified B2B lead dropped by 44% while lead volume doubled.',
    outcome: 'Generated $1.8M in attributed pipeline revenue in the first two quarters.'
  },
  {
    id: 't-3',
    author: 'Rajiv Singhal',
    role: 'Managing Trustee',
    company: 'Greenfield Public School Network',
    location: 'Meerut, Uttar Pradesh',
    rating: 5,
    projectType: 'Vedmarg ERP & Mobile App',
    quote: 'Adopting TechSakha Vedmarg software was the single best digital decision our schools made. Managing 4,500 students, fee receipts, and parent notifications has never been so seamless and error-free.',
    outcome: 'Saved over 300 administrative hours each term and digitized 100% of student records.'
  }
];

export const COMPANY_STATS = [
  { value: '840+', label: 'Projects Successfully Delivered' },
  { value: '700+', label: 'Global & Domestic Clients' },
  { value: '8+ Years', label: 'Continuous Engineering Excellence' },
  { value: '99.4%', label: 'Long-Term Client Retention Rate' }
];

export const AWARDS_LIST = [
  {
    title: 'GECL Award Winner 2021',
    subtitle: '4 Category Winner for IT Innovation & Software Excellence',
    institution: 'Tula Institute Dehradun'
  },
  {
    title: 'Google Street View Trusted Agency',
    subtitle: 'Official Google Certified Partner for 360° Virtual Tours',
    institution: 'Google Official Agency Directory'
  },
  {
    title: 'StartupIndia Certified',
    subtitle: 'Recognized by Department for Promotion of Industry and Internal Trade',
    institution: 'Government of India'
  },
  {
    title: 'ISO 9001:2015 Certified',
    subtitle: 'Audited Quality Management & Software Engineering Processes',
    institution: 'International Standards'
  }
];
