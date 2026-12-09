export type ProductSlug = 'borebro' | 'flowpart' | 'kindred' | 'qrpic' | 'toolarc';

export interface Product {
  slug: ProductSlug;
  name: string;
  tagline: string;
  blurb: string;
  accent: string;
  logo: string;
  image: string;
  href: string;
  features: string[];
}

export const PRODUCTS: Product[] = [
  {
    slug: 'kindred',
    name: 'Kindred',
    tagline: 'Kind words are light, but they land.',
    blurb:
      'Signup-free global connection — anonymous letters across borders, kindness between strangers, and cross-cultural perspectives. No feeds, likes, or mandatory accounts.',
    accent: 'var(--vk-kindred)',
    logo: '/brand/logos/kindred.jpg',
    image: '/media/products/shots/kindred.png',
    href: '#coming-soon',
    features: [
      'Letters Across the World (private queue + public)',
      'A Little Kindness — request or give encouragement',
      'Borrow My Perspective — culture & life Q&A',
      'Session continuity + recovery codes (no signup)',
      'Realtime inbox · moderation · privacy by design',
    ],
  },
  {
    slug: 'borebro',
    name: 'BoreBro',
    tagline: 'Tap something dumb. Feel better.',
    blurb:
      'A boredom desk with sixty-one games, desk tools, and chill toys for the minutes between real work — playful, fast, and local-friendly.',
    accent: 'var(--vk-borebro)',
    logo: '/brand/logos/borebro.jpg',
    image: '/media/products/shots/borebro.png',
    href: '#coming-soon',
    features: [
      '61 toys across puzzles, arcade, words, idle & chill',
      'Desk tools that actually save a minute',
      'Game of the day + favorites on device',
      'Searchable catalog with short play sessions',
      'Friendly reset energy — no account required',
    ],
  },
  {
    slug: 'flowpart',
    name: 'FlowPart',
    tagline: 'Project intelligence that never leaves your browser.',
    blurb:
      'Visual project planning with Critical Path, Scenario Lab, Lifecycle Manager, and Process Intelligence — 100% IndexedDB local persistence.',
    accent: 'var(--vk-flowpart)',
    logo: '/brand/logos/flowpart.jpg',
    image: '/media/products/shots/flowpart.png',
    href: '#coming-soon',
    features: [
      'Timeline Planner with Critical Path / Gantt',
      'Visual Workspace project maps',
      'Scenario Lab · Dependency Explorer',
      'Resource Planner · Risk Analysis',
      'Process Intelligence + Reports · local-only data',
    ],
  },
  {
    slug: 'qrpic',
    name: 'QRPIC',
    tagline: 'Image to QR set. Reconstruct with confidence.',
    blurb:
      'Browser-only image encoding into QR module sets with verifiable reconstruction — Binary Chunk and Image Tile modes, no uploads.',
    accent: 'var(--vk-qrpic)',
    logo: '/brand/logos/qrpic.jpg',
    image: '/media/products/shots/qrpic.png',
    href: '#coming-soon',
    features: [
      'Binary Chunk mode — exact file + SHA-256',
      'Image Tile mode for visual grids',
      'ZIP / PDF / individual QR downloads',
      'Random-order decode · missing/dupe detection',
      'Fully client-side privacy',
    ],
  },
  {
    slug: 'toolarc',
    name: 'ToolArc',
    tagline: 'Everyday tools. Private by default.',
    blurb:
      'Three hundred free browser tools for PDF, images, text, and developer utilities — clay workbench UI, local-first, no installs.',
    accent: 'var(--vk-toolarc)',
    logo: '/brand/logos/toolarc.jpg',
    image: '/media/products/shots/toolarc.png',
    href: '#coming-soon',
    features: [
      '300 tools across 21 categories',
      '6 workflow kits on Home',
      'Local / API privacy badges',
      'Favorites, recents, search, PWA',
      'Trust pages: Privacy · How it works · Roadmap',
    ],
  },
];
