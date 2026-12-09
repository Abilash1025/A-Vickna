# A-Vickna site plan — unique, advanced, animated

## Before coding (brand direction)

- **Brand direction:** Workshop of one — warm ink on bright paper, “leisure studio with serious craft.” Not agency chrome. Not dark neon. Think: desk lamp, tea cup, whiteboard markers, small robot arm, five product stamps on the wall.  
- **Type pairing:** Display = expressive geometric sans with character (candidates: **Satoshi / Cabinet Grotesk / Syne**); Body = clean readable sans (candidates: **Geist / Manrope**); Optional mono for product labels (**JetBrains Mono / Geist Mono**). Avoid Inter-only.  
- **Hero concept:** Full-bleed living portrait of Vickna (Animated loop) with brand name as hero signal, one line about building products after hours, one CTA group (Products / Hire the studio). No stats strip, no card grid in hero.  
- **Image plan:** Use `Animated/` as the visual system — coding, tea, robot arm, whiteboard, late desk — compressed to web-friendly loops + WebP stills; generate logos as a matched stamp family.  
- **Section map:** Hero → Products constellation → How Vickna works → Studio (clients) → Origin (Vickna story) → Contact.

---

## Site job

Two jobs, one site:

1. **Show the five products** as a family under A-Vickna  
2. **Offer studio / client work** without turning into a second portfolio dump

Secondary: introduce Vickna as a character people remember.

---

## Information architecture

```text
/                 Home (brand + products + studio tease)
/products         Constellation index
/products/:slug   Product detail (BoreBro, FlowPart, Kindred, ImageQR, ToolArc)
/studio           Client work + how engagement works
/about            Vickna / origin / leisure thesis
/contact          Hire / collab / product feedback
```

Optional later: `/lab` experiments, blog — **not** in v1.

---

## Home — section by section

### 0. Custom loader (20–40s max feeling, actually <1.5s)

- Monogram stamp “V” or “A·V” presses / stamps onto paper  
- Soft ink bleed → site reveals  
- Reuse motion language later on product stamps

### 1. Hero (one composition)

| Element | Content |
|---------|---------|
| Brand | **A-Vickna** (or **Vickna**) as large hero signal |
| Headline | One line — e.g. *Software I build when the day job sleeps.* |
| Support | One short sentence — products + select client work |
| CTA group | Primary: Explore products · Secondary: Hire the studio |
| Visual | Full-bleed Animated loop (coding / tea / robot) — edge to edge |

Rules: no stats, no client logos, no product card grid, no floating badges on the video.

### 2. Products constellation

- One headline: *Five products. One workshop.*  
- Five **stamp tiles** (same logo format) in a deliberate composition — not a SaaS feature grid  
- Hover: short muted loop or still swap + one-line blurb  
- Click → product page or external live URL  

Order suggestion (emotion → utility → social → weird → flagship):  
**Kindred → BoreBro → FlowPart → ImageQR → ToolArc**  
or traffic-first: **ToolArc → Kindred → FlowPart → BoreBro → ImageQR** (decide with you)

### 3. Workshop reel

- Horizontal or staged sequence of Animated clips: whiteboard → robot → late desk → smile  
- Caption strip: *Built at night. Shipped for real.*  
- Motion: scrub / pin on scroll (GSAP ScrollTrigger) — 1 intentional sequence, not five competing ones

### 4. Studio lane

- One purpose: prove client craft  
- Headline: *Also: sites for people with real businesses.*  
- Three case rows (NS Print · ZidFit · Script Art House) — image + one sentence + visit  
- Soft CTA: Start a project

### 5. Origin seal

- Compact story block (not the whole page)  
- Wax-seal / stamp visual echoing Kindred craft without copying Kindred brand  
- Copy from copy-bank Origin section

### 6. Contact

- Simple: email / WhatsApp / LinkedIn  
- Two intents: Product feedback · Studio inquiry  
- No fake “book a demo” SaaS form unless you want it

---

## Product detail pages

Shared template (same format = family feeling):

1. Product stamp logo + name as hero signal  
2. One headline + one support  
3. One dominant screenshot / short UI loop  
4. Three truth bullets (what / who / privacy stance)  
5. CTA: Open app (external) + Back to constellation  
6. “Part of A-Vickna” footer strip with sibling stamps

---

## Motion system (advanced, not noisy)

Ship **3 intentional motions** site-wide:

1. **Stamp press** — loader + logo hover + section entrances  
2. **Workshop scroll reel** — pinned media sequence  
3. **Constellation breathe** — stamps ease into place with shared stagger  

Optional 4th (only if performance allows): subtle parallax on hero video poster layers.

Respect `prefers-reduced-motion`: stills only.

---

## Visual system (parent brand tokens — draft)

```css
:root {
  --vk-paper: #f7f4ef;        /* warm paper — not cream+terracotta cliché if accent is wrong */
  --vk-ink: #1a1c22;          /* near-black ink */
  --vk-ink-soft: #4a4f5c;
  --vk-accent: #2f5d50;       /* deep workshop green — distinct from ToolArc sage & FlowPart ruby */
  --vk-accent-2: #c45c26;     /* ember / desk-lamp orange for sparingly used energy */
  --vk-line: #e4ddd3;
  --vk-radius: 14px;
  --vk-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --vk-font-display: "...";
  --vk-font-body: "...";
  --vk-font-mono: "...";
}
```

Product sites keep their own palettes. **Company site** uses Vickna tokens; product stamps carry each product’s accent inside the shared mark format.

Avoid: purple glow, Inter-only, cream+terracotta+serif broadsheet clone, dark-mode default, emoji icon rows.

---

## Technical recommendation

| Choice | Suggestion |
|--------|------------|
| Framework | **Angular** standalone (locked) |
| Motion | GSAP + ScrollTrigger (+ optional Motion One / Lenis) |
| CSS | Custom design tokens + utility layer (e.g. open-props or lightweight toolkit — not generic Bootstrap skin) |
| Product CTAs | Dummy / `#` placeholder links until live URLs are ready |
| Media | ffmpeg → 720p/1080p short loops, muted, `playsinline`, WebP posters |
| Logos | SVG primary + PNG/WebP fallbacks in `/brand` |
| i18n | English v1 |
| Analytics | Optional, privacy-light |

---

## Build phases

1. **Decide** answers in `07-questions-for-you.md`  
2. **Logo system** generation (parent + 5)  
3. **Media prep** (compress Animated set, pick hero 3)  
4. **Static wire + motion prototype** (hero + constellation)  
5. **Full pages + copy**  
6. **QA mobile / reduced-motion / Lighthouse**  
7. **Domain + connect product footers to A-Vickna later**

---

## Success criteria

- First viewport fails the “remove nav → still branded?” test **in Vickna’s favor**  
- Someone remembers *Vickna* and *at least two products* after 30 seconds  
- Site feels as crafted as Kindred / NS Print / ToolArc — not a template  
- Logos clearly read as one family
