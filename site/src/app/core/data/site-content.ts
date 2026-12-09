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
  title: 'Company craft',
  titleAccent: 'that ships',
  sub: 'Private-first products and brand-true client software — scoped, built, and delivered under one company bar.',
  body: [
    'A-Vickna is a software company run by Vickna (Ravichandran Abilash) — shipping Angular products and full-stack client systems with NestJS, Laravel, Node.js, Firebase, and SQL/NoSQL.',
    'By day: production engineering at Omni-Health, including robotics with URScript & ROS. By choice: A-Vickna products and select client builds that meet the same craft bar.',
  ],
  panelBadge: 'Independent company delivery',
  panelTitleBefore: 'From brief to production — ',
  panelTitleAccent: 'company-built',
  panelBody:
    'We take product and client ideas from concept to production — Angular front-ends, NestJS & Laravel APIs, and Firebase, MySQL & NoSQL backends, scoped, built, and shipped as A-Vickna.',
  stats: [
    { value: '5 products', label: 'Kindred · BoreBro · more' },
    { value: 'End-to-end', label: 'Discovery → deploy' },
    { value: 'Web + APIs', label: 'Full-stack builds' },
    { value: '20+', label: 'Projects delivered' },
    { value: 'Remote', label: 'Async collaboration' },
    { value: 'Robotics', label: 'URScript · ROS' },
  ],
  meta: [
    { label: 'Company', value: 'A-Vickna' },
    { label: 'Founder', value: 'Vickna · Abilash' },
    { label: 'Base', value: 'Negombo, Sri Lanka' },
    { label: 'Focus', value: 'Products + client software' },
  ],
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
      title: 'Build',
      text: 'Angular front-ends on typed NestJS & Laravel APIs, data layer first.',
    },
    {
      n: '02',
      title: 'Ship',
      text: 'From brief to production — handover docs, deploys, ongoing support.',
    },
    {
      n: '03',
      title: 'Integrate',
      text: 'Web systems wired to real robotics where the work demands it.',
    },
  ],
  roles: ['Software Company', 'Product Studio', 'Client Engineering', 'Robotics-aware'],
};

export const CLIENTS = [
  {
    name: 'NS Print Mart',
    outcome: 'A press-true company site for Colombo printing.',
    kind: 'Client · Colombo · Printing',
    blurb:
      'Premium printing company site — brand-first hero, press metaphor, finishes, quote flow. Angular + GSAP + Three production craft.',
    href: '#coming-soon',
    image: '/media/products/nsprint/hero.png',
    tags: ['Angular', 'GSAP', 'Three.js', 'Client'],
  },
  {
    name: 'ZidFit',
    outcome: 'A live trainer platform for a Dubai fitness brand.',
    kind: 'Client · Dubai · Fitness',
    blurb:
      'Gym trainer platform with programs, trainer profiles, and booking flows for a Dubai fitness brand. Live at zidfit.com.',
    href: 'https://zidfit.com',
    image: '/media/portfolio/zidfit.png',
    tags: ['Angular', 'Client', 'Live'],
  },
  {
    name: 'Script Art House',
    outcome: 'Author services, live from draft to shelf.',
    kind: 'Client · Publishing',
    blurb:
      'Author services from draft to shelf — KDP, Ingram, cover, interior, discovery. Angular + Firebase. Live at scriptarthouse.com.',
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
  title: 'Abilash for the world. Vickna for the company.',
  paragraphs: [
    'When I was born, my mom had two names ready — Abilasha if I was a girl, Vickna Sagar if I was a boy. The nurses asked for the certificate name too fast. She panicked and wrote Abilash.',
    'Abilash remains the day-job and portfolio name. A-Vickna is the software company identity — products and client work under the name that almost was.',
  ],
};

export const CONTACT = {
  email: 'abivithi30@gmail.com',
  whatsapp: '94766507473',
  linkedin: 'https://linkedin.com/in/ravichandran-abilash-b25b641b1',
  github: 'https://github.com/Abilash1025',
};
