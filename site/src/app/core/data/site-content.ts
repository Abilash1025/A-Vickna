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
  title: 'We build private-first products and brand-true client software.',
  body: [
    'A-Vickna is a software company run by Vickna (Ravichandran Abilash) — shipping Angular products and full-stack client systems with NestJS, Laravel, Node.js, Firebase, and SQL/NoSQL.',
    'By day: production engineering at Omni-Health, including robotics with URScript & ROS. By choice: A-Vickna products and select client builds that meet the same craft bar.',
  ],
  meta: [
    { label: 'Company', value: 'A-Vickna' },
    { label: 'Founder', value: 'Vickna · Abilash' },
    { label: 'Base', value: 'Negombo, Sri Lanka' },
    { label: 'Focus', value: 'Products + client software' },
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
    kind: 'Client · Colombo · Printing',
    blurb:
      'Premium printing company site — brand-first hero, press metaphor, finishes, quote flow. Angular + GSAP + Three production craft.',
    href: '#coming-soon',
    image: '/media/products/nsprint/hero.png',
    tags: ['Angular', 'GSAP', 'Three.js', 'Client'],
  },
  {
    name: 'ZidFit',
    kind: 'Client · Dubai · Fitness',
    blurb:
      'Gym trainer platform with programs, trainer profiles, and booking flows for a Dubai fitness brand. Live at zidfit.com.',
    href: 'https://zidfit.com',
    image: '/media/portfolio/zidfit.png',
    tags: ['Angular', 'Client', 'Live'],
  },
  {
    name: 'Script Art House',
    kind: 'Client · Publishing',
    blurb:
      'Author services from draft to shelf — KDP, Ingram, cover, interior, discovery. Angular + Firebase. Live at scriptarthouse.com.',
    href: 'https://scriptarthouse.com/',
    image: '/media/portfolio/script-art-house.png',
    tags: ['Angular', 'Firebase', 'Live'],
  },
];

export const WORKSHOP_REELS = [
  {
    src: '/media/hero-loop.mp4',
    poster: '/media/hero-still.jpg',
    caption: 'Late desk · shipping mode',
  },
  {
    src: '/media/robot-loop.mp4',
    poster: '/media/robot-still.jpg',
    caption: 'Robot on the bench · URScript / ROS',
  },
  {
    src: '/media/sketch-loop.mp4',
    poster: '/media/projects-still.jpg',
    caption: 'Architecture before code',
  },
  {
    src: '/media/smile-loop.mp4',
    poster: '/media/hero-still.jpg',
    caption: 'Leisure studio · still serious',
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
