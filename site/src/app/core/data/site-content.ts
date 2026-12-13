import { PRODUCTS } from './products';

export { PRODUCTS };

export const TECH_MARQUEE = [
  'Angular',
  'NestJS',
  'Laravel',
  'Node.js',
  'Firebase',
  'MySQL',
  'TypeScript',
  'RxJS',
  'URScript',
  'ROS',
  'GSAP',
  'Three.js',
];

export const ABOUT = {
  eyebrow: 'A-Vickna · Software company',
  title: 'The company Abilash runs',
  titleAccent: '',
  sub: 'A small startup he opened for himself — products and client work from one desk in Negombo.',
  founder: {
    name: 'Ravichandran Abilash',
    aka: 'Vickna',
    role: 'Founder · Engineer · Product builder',
    base: 'Negombo, Sri Lanka',
    dayJob:
      'Abilash works a day job in production engineering — and still needed something that was his. A-Vickna is that place: a small company under the name Vickna, where he builds for himself first.',
    portrait: '/brand/logos/abilash-portfolio.jpg',
    companyMark: '/brand/logos/a-vickna.jpg',
  },
  leadOpen:
    'A-Vickna is Abilash’s own small software startup — not a big agency. Opened so he could ship exclusive products and selected client systems under one seal, on his terms, from Negombo.',
  lead: [
    'Kindred, BoreBro, FlowPart, QRPIC, ToolArc — exclusive A-Vickna builds.',
    'Brand-true systems for printing, fitness, and publishing.',
  ],
  aboutMe: {
    label: 'About me',
    text:
      'I’m Ravichandran Abilash — people also know me as Vickna. I opened A-Vickna because I needed a company of my own: a quiet startup desk to invent products, take on brand-true client work, and prove craft without waiting for permission. Five exclusive products and builds like NS Print Mart, ZidFit, and Script Art House came from that choice.',
    cta: 'View my portfolio',
    href: '#clients',
  },
  company: {
    title: 'What this company is for',
    paragraphs: [
      'A-Vickna ships software as a company — exclusive products and brand-true client systems, with Abilash owning discovery through deploy.',
    ],
  },
  ownProducts: [
    { name: 'Kindred', line: 'Signup-free kindness & letters across borders' },
    { name: 'BoreBro', line: '61-game boredom desk for builders' },
    { name: 'FlowPart', line: 'Local-only project intelligence' },
    { name: 'QRPIC', line: 'Browser-only image ↔ QR pipelines' },
    { name: 'ToolArc', line: '300 private-first browser tools' },
  ],
  tracks: [
    {
      title: 'Own products',
      badge: 'Exclusive · A-Vickna',
      text: 'Exclusive company products by Vickna.',
    },
    {
      title: 'Client software',
      badge: 'Brand-true builds',
      text: 'Selected brand-true client delivery.',
    },
  ],
  body: [
    'A-Vickna is a software company run by Vickna (Ravichandran Abilash).',
  ],
  panelBadge: 'Independent company delivery',
  panelTitleBefore: 'From brief to production — ',
  panelTitleAccent: 'company-built',
  panelBody: 'Concept to production under A-Vickna — save, build, test, deploy on one craft bar.',
  stats: [
    { value: '5', label: 'Own products' },
    { value: '3', label: 'Client systems' },
    { value: '1', label: 'Desk · Negombo' },
  ],
  meta: [
    { label: 'Company', value: 'A-Vickna' },
    { label: 'Founder', value: 'Vickna · Abilash' },
    { label: 'Base', value: 'Negombo, Sri Lanka' },
  ],
  services: [],
  pillars: [
    {
      title: 'Web Applications',
      text: 'Responsive, fast front-ends with Angular and modern TypeScript stacks.',
    },
    {
      title: 'APIs & Backends',
      text: 'NestJS, Laravel, and Node.js services with auth, validation, and real-time features.',
    },
    {
      title: 'Databases & Cloud',
      text: 'Firebase, MySQL, MongoDB, and SQL/NoSQL — structured for performance and growth.',
    },
    {
      title: 'Deploy & Support',
      text: 'Launch to production, handover docs, and ongoing fixes so products stay healthy.',
    },
  ],
  how: [
    {
      n: '01',
      title: 'Discover',
      text: 'Scope the problem, users, and constraints — product or client brief — before a line of UI.',
    },
    {
      n: '02',
      title: 'Build',
      text: 'Angular surfaces on typed NestJS & Laravel APIs, with the data layer designed first.',
    },
    {
      n: '03',
      title: 'Ship',
      text: 'Deploy to production with handover docs, monitoring hooks, and a clear support path.',
    },
    {
      n: '04',
      title: 'Integrate',
      text: 'Wire web systems to real robotics where the work demands URScript or ROS.',
    },
  ],
  roles: ['Software Company', 'Product Studio', 'Client Engineering', 'Robotics-aware'],
};

export const PRODUCTS_INTRO = {
  eyebrow: 'Our products · Exclusive',
  title: 'Our products. Built only by A-Vickna.',
  lede: 'These five are A-Vickna’s own company products — conceived, designed, and engineered by Vickna. Not client hand-me-downs. Not white-label shells. Exclusive development under the company seal.',
  note: 'Every product below ships under the A-Vickna privacy and craft bar: Angular-led where it fits, private-first defaults, and production-minded delivery.',
};

export const CLIENTS_INTRO = {
  eyebrow: 'Client software',
  title: 'Selected work for real businesses',
  lede: 'Brand-true builds for printing, fitness, and publishing — separate from Our Products above. Same craft bar as the company line, built for real businesses.',
};

export const CLIENTS = [
  {
    slug: 'ns-print',
    name: 'NS Print Mart',
    outcome: 'A press-true company site for Colombo printing.',
    kind: 'Client · Colombo · Printing',
    blurb:
      'Premium printing company site — brand-first hero, press metaphor, finishes, and quote flow. Built as a production Angular experience with GSAP and Three craft — not a theme skin.',
    detail:
      'Client engagement: full company-site delivery for a Colombo print business. Focus on brand elevation, press-room metaphor, and a path from browse → quote.',
    href: '#coming-soon',
    image: '/media/products/nsprint/hero.png',
    tags: ['Angular', 'GSAP', 'Three.js', 'Client'],
  },
  {
    slug: 'zidfit',
    name: 'ZidFit',
    outcome: 'A live trainer platform for a Dubai fitness brand.',
    kind: 'Client · Dubai · Fitness',
    blurb:
      'Gym trainer platform with programs, trainer profiles, and booking flows for a Dubai fitness brand. Live at zidfit.com.',
    detail:
      'Client engagement: productized fitness web for trainers and members — profiles, programs, and booking under a brand-true Dubai fitness identity.',
    href: 'https://zidfit.com',
    image: '/media/portfolio/zidfit.png',
    tags: ['Angular', 'Client', 'Live'],
  },
  {
    slug: 'script-art-house',
    name: 'Script Art House',
    outcome: 'Author services, live from draft to shelf.',
    kind: 'Client · Publishing',
    blurb:
      'Author services from draft to shelf — KDP, Ingram, cover, interior, discovery. Angular + Firebase. Live at scriptarthouse.com.',
    detail:
      'Client engagement: publishing services platform for authors — discovery through production paths, with Angular front end and Firebase backend.',
    href: 'https://scriptarthouse.com/',
    image: '/media/portfolio/script-art-house.png',
    tags: ['Angular', 'Firebase', 'Live'],
  },
];

/** Workshop story order: plan → think → build → polish → night grind → ship */
export const WORKSHOP_REELS = [
  {
    src: '/media/sketch-loop.mp4',
    poster: '/media/sketch-still.jpg',
    caption: 'Architecture before code',
    crop: 'arch' as const,
  },
  {
    src: '/media/think-loop.mp4',
    poster: '/media/think-still.jpg',
    caption: 'Whiteboard · think it through',
    crop: 'letterbox' as const,
  },
  {
    src: '/media/hero-loop.mp4',
    poster: '/media/coding-vickna-still.jpg',
    caption: 'Coding desk · deep focus',
  },
  {
    src: '/media/product-ui-loop.mp4',
    poster: '/media/product-ui-still.jpg',
    caption: 'Product UI · last polish',
  },
  {
    src: '/media/coffee-loop.mp4',
    poster: '/media/tea-still.jpg',
    caption: 'Late desk · shipping mode',
    crop: 'zoom' as const,
  },
  {
    src: '/media/deploy-loop.mp4',
    poster: '/media/deploy-still.jpg',
    caption: 'Deploy · production live',
  },
];

export const ORIGIN = {
  eyebrow: 'Why Vickna',
  title: 'Abilash for the world. Vickna for the company.',
  paragraphs: [
    'When I was born, my mom had two names ready — Abilasha if I was a girl, Vickna Sagar if I was a boy. The nurses asked for the certificate name too fast. She panicked and wrote Abilash.',
    'Abilash is the name on the birth certificate and the day-job / portfolio identity — the person clients and colleagues already know. Vickna was the name she almost gave him. A-Vickna is the company built under that second name.',
    'Opening the company under Vickna was intentional. Personal portfolio sites hold experiments and biography. A company needs a seal, a product line, a client delivery promise, and a place those things can grow without confusing “me” with “the workshop.”',
    'Abilash remains the engineer people meet. Vickna ships as A-Vickna — five exclusive products, selected client systems, and a craft bar that does not bend for speed alone.',
  ],
};

export const CONTACT = {
  email: 'abivithi30@gmail.com',
  whatsapp: '94766507473',
  linkedin: 'https://linkedin.com/in/ravichandran-abilash-b25b641b1',
  github: 'https://github.com/Abilash1025',
  eyebrow: 'Contact',
  title: 'Start a software project with A-Vickna',
  lede: 'Own-product collaboration, brand-true client sites, Angular systems, APIs, or robotics-aware builds. Messages open WhatsApp with Abilash.',
  offerings: [
    'New product scoped and built under A-Vickna',
    'Company / marketing site with real craft',
    'NestJS · Laravel · Node API work',
    'Private-first tool or dashboard',
    'Robotics-aware web + URScript / ROS',
  ],
};
