export interface StudioCase {
  name: string;
  kind: string;
  blurb: string;
  href: string;
}

/** Curated from portfolio + client folders — not a full portfolio dump */
export const STUDIO_CASES: StudioCase[] = [
  {
    name: 'NS Print Mart',
    kind: 'Client · Colombo · Printing',
    blurb:
      'Digital and offset printing site with a brand-first hero, press metaphor, and production-line motion.',
    href: '#coming-soon',
  },
  {
    name: 'ZidFit',
    kind: 'Client · Dubai · Fitness',
    blurb:
      'Trainer platform presence for a Dubai fitness brand. Programs, profiles, and booking story.',
    href: 'https://zidfit.com',
  },
  {
    name: 'Script Art House',
    kind: 'Client · Publishing',
    blurb:
      'Author services site from draft toward the shelf: KDP, Ingram, cover, and discovery copy.',
    href: 'https://scriptarthouse.com/',
  },
];
