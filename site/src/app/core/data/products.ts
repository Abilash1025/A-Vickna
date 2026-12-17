export type ProductSlug = 'borebro' | 'flowpart' | 'kindred' | 'qrpic' | 'toolarc';

export type ProductIcon =
  | 'mail'
  | 'heart'
  | 'globe'
  | 'game'
  | 'spark'
  | 'chart'
  | 'map'
  | 'lock'
  | 'qr'
  | 'zip'
  | 'tool'
  | 'kit';

export interface ProductHighlight {
  icon: ProductIcon;
  label: string;
  color: string;
}

export interface ProductCatchy {
  text: string;
  color: string;
}

export interface Product {
  slug: ProductSlug;
  name: string;
  tagline: string;
  blurb: string;
  exclusive: string;
  stack: string[];
  audience: string;
  /** Primary brand color from the product’s own tokens */
  accent: string;
  /** Soft tint for card surface (solid, no gradient) */
  surface: string;
  logo: string;
  imageDesktop: string;
  imageMobile: string;
  href: string;
  features: string[];
  highlights: ProductHighlight[];
  catchy: ProductCatchy[];
}

export const PRODUCTS: Product[] = [
  {
    slug: 'kindred',
    name: 'Kindred',
    tagline: 'Kind words are light, but they land.',
    blurb:
      'Signup-free global connection — anonymous letters across borders, kindness between strangers, and cross-cultural perspectives. No feeds, likes, or mandatory accounts.',
    exclusive:
      'Exclusive A-Vickna product. Concept, UX, and engineering owned by the company — built to prove private-first social can feel human without harvesting identity.',
    stack: ['Angular', 'Realtime', 'Privacy-first'],
    audience: 'People who want kindness and perspective without social-network noise.',
    accent: 'var(--vk-kindred)',
    surface: '#f6f7fb',
    logo: '/brand/logos/kindred-icon.png',
    imageDesktop: '/media/products/shots/kindred-desktop.png',
    imageMobile: '/media/products/shots/kindred-mobile.png',
    href: '#coming-soon',
    features: [
      'Letters Across the World (private thread + public)',
      'A Little Kindness — request or give encouragement',
      'Borrow My Perspective — culture & life Q&A',
      'Session continuity + recovery codes (no signup)',
      'Realtime inbox · moderation · privacy by design',
    ],
    highlights: [
      { icon: 'mail', label: 'Letters Across the World', color: '#7a1f3d' },
      { icon: 'heart', label: 'A Little Kindness', color: '#a8456a' },
      { icon: 'globe', label: 'Borrow My Perspective', color: '#5b8fd6' },
      { icon: 'lock', label: 'No signup required', color: '#3f8f71' },
    ],
    catchy: [
      { text: 'Private-first social', color: '#1f2a44' },
      { text: 'Cross-border kindness', color: '#5b8fd6' },
      { text: 'Human, not harvested', color: '#7a1f3d' },
    ],
  },
  {
    slug: 'borebro',
    name: 'BoreBro',
    tagline: 'Tap something dumb. Feel better.',
    blurb:
      'A boredom desk with sixty-one games, desk tools, and chill toys for the minutes between real work — playful, fast, and local-friendly.',
    exclusive:
      'Exclusive A-Vickna product. Designed as a reset desk for builders — every toy and tool engineered in-house for short, local-friendly sessions.',
    stack: ['Angular', 'Local-first', 'PWA-ready'],
    audience: 'Builders who need a clean break between deep work blocks.',
    accent: 'var(--vk-borebro)',
    surface: '#f6f8fb',
    logo: '/brand/logos/borebro-icon.png',
    imageDesktop: '/media/products/shots/borebro-desktop.png',
    imageMobile: '/media/products/shots/borebro-mobile.png',
    href: '#coming-soon',
    features: [
      '61 toys across puzzles, arcade, words, idle & chill',
      'Desk tools that actually save a minute',
      'Game of the day + favorites on device',
      'Searchable catalog with short play sessions',
      'Friendly reset energy — no account required',
    ],
    highlights: [
      { icon: 'game', label: '61 toys & games', color: '#3a63d8' },
      { icon: 'spark', label: 'Desk tools', color: '#a2622c' },
      { icon: 'heart', label: 'Game of the day', color: '#1f7a52' },
      { icon: 'lock', label: 'No account needed', color: '#0b1f3a' },
    ],
    catchy: [
      { text: 'Tap. Play. Reset.', color: '#3a63d8' },
      { text: 'Local-friendly', color: '#a2622c' },
      { text: 'Builder break desk', color: '#1f7a52' },
    ],
  },
  {
    slug: 'flowpart',
    name: 'FlowPart',
    tagline: 'Project intelligence that never leaves your browser.',
    blurb:
      'Visual project planning with Critical Path, Scenario Lab, Lifecycle Manager, and Process Intelligence — 100% IndexedDB local persistence.',
    exclusive:
      'Exclusive A-Vickna product. Project intelligence that stays on device — Critical Path, scenarios, and process views without uploading your plan to a vendor cloud.',
    stack: ['Angular', 'IndexedDB', 'Local-only'],
    audience: 'PMs and builders who need serious planning without SaaS lock-in.',
    accent: 'var(--vk-flowpart)',
    surface: '#faf7f7',
    logo: '/brand/logos/flowpart-icon.png',
    imageDesktop: '/media/products/shots/flowpart-desktop.png',
    imageMobile: '/media/products/shots/flowpart-mobile.png',
    href: '#coming-soon',
    features: [
      'Timeline Planner with Critical Path / Gantt',
      'Visual Workspace project maps',
      'Scenario Lab · Dependency Explorer',
      'Resource Planner · Risk Analysis',
      'Process Intelligence + Reports · local-only data',
    ],
    highlights: [
      { icon: 'chart', label: 'Critical Path / Gantt', color: '#4f0606' },
      { icon: 'map', label: 'Scenario Lab', color: '#4776a8' },
      { icon: 'spark', label: 'Process Intelligence', color: '#26845b' },
      { icon: 'lock', label: '100% IndexedDB local', color: '#d18b28' },
    ],
    catchy: [
      { text: 'Never leaves browser', color: '#4f0606' },
      { text: 'PM without SaaS lock-in', color: '#4776a8' },
      { text: 'Plan on device', color: '#26845b' },
    ],
  },
  {
    slug: 'qrpic',
    name: 'QRPIC',
    tagline: 'Image to QR set. Reconstruct with confidence.',
    blurb:
      'Browser-only image encoding into QR module sets with verifiable reconstruction — Binary Chunk and Image Tile modes, no uploads.',
    exclusive:
      'Exclusive A-Vickna product. Image ↔ QR pipelines that never leave the browser — Binary Chunk and Image Tile modes with verifiable reconstruction.',
    stack: ['Angular', 'Crypto checks', 'Client-side'],
    audience: 'Anyone who needs portable image encoding without cloud upload.',
    accent: 'var(--vk-qrpic)',
    surface: '#f5f7fa',
    logo: '/brand/logos/qrpic-icon.png',
    imageDesktop: '/media/products/shots/qrpic-desktop.png',
    imageMobile: '/media/products/shots/qrpic-mobile.png',
    href: '#coming-soon',
    features: [
      'Binary Chunk mode — exact file + SHA-256',
      'Image Tile mode for visual grids',
      'ZIP / PDF / individual QR downloads',
      'Random-order decode · missing/dupe detection',
      'Fully client-side privacy',
    ],
    highlights: [
      { icon: 'qr', label: 'Binary Chunk mode', color: '#0b1f36' },
      { icon: 'spark', label: 'Image Tile mode', color: '#1f6feb' },
      { icon: 'zip', label: 'ZIP / PDF export', color: '#1b7a4a' },
      { icon: 'lock', label: 'Fully client-side', color: '#9a6700' },
    ],
    catchy: [
      { text: 'No uploads. Ever.', color: '#0b1f36' },
      { text: 'Verifiable rebuild', color: '#1f6feb' },
      { text: 'SHA-256 checked', color: '#1b7a4a' },
    ],
  },
  {
    slug: 'toolarc',
    name: 'ToolArc',
    tagline: 'Everyday tools. Private by default.',
    blurb:
      'Three hundred free browser tools for PDF, images, text, and developer utilities — clay workbench UI, local-first, no installs.',
    exclusive:
      'Exclusive A-Vickna product. A 300-tool workbench with local-first defaults and clear privacy badges — company-built utility craft at scale.',
    stack: ['Angular', 'Local / API badges', 'PWA'],
    audience: 'Anyone who needs everyday PDF, image, text, and developer tools without install friction.',
    accent: 'var(--vk-toolarc)',
    surface: '#f7f9f8',
    logo: '/brand/logos/toolarc-icon.png',
    imageDesktop: '/media/products/shots/toolarc-desktop.png',
    imageMobile: '/media/products/shots/toolarc-mobile.png',
    href: '#coming-soon',
    features: [
      '300 tools across 21 categories',
      '6 workflow kits on Home',
      'Local / API privacy badges',
      'Favorites, recents, search, PWA',
      'Trust pages: Privacy · How it works · Roadmap',
    ],
    highlights: [
      { icon: 'tool', label: '300 browser tools', color: '#5a7863' },
      { icon: 'kit', label: '21 categories', color: '#3d4658' },
      { icon: 'spark', label: 'Workflow kits', color: '#4a6852' },
      { icon: 'lock', label: 'Local-first privacy', color: '#525e75' },
    ],
    catchy: [
      { text: 'Private by default', color: '#5a7863' },
      { text: 'Clay workbench', color: '#3d4658' },
      { text: 'No install friction', color: '#4a6852' },
    ],
  },
];
