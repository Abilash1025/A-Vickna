# Logo system — A-Vickna + 5 products (same format)

## Goal

Every mark should feel like it came from **one stamp kit**: same container, same typography rules, same stroke weight — only glyph + accent change per product.

## Shared format (the “stamp”)

```text
┌─────────────────┐
│                 │
│      GLYPH      │   square tile, 1:1
│                 │
│   WORDMARK      │   optional lockup below or beside
└─────────────────┘
```

### Fixed rules (all 6 marks)

| Rule | Spec |
|------|------|
| Container | Rounded square **stamp** (radius ~18–22% of side) OR soft rectangle with identical corner radius |
| Grid | Glyph optically centered in upper 60%; wordmark in lower band OR separate horizontal lockup |
| Stroke | Single weight family (e.g. 2.5 / 100 units) — no random thick/thin logos |
| Wordmark | Same font, same casing rule (**Title Case** or **lowercase** — pick one for all) |
| Clear space | 1× corner-radius padding around stamp |
| Export | SVG master + 512 PNG + 192 favicon crop |
| Monochrome | Must work in single ink on paper and single white on ink |

### Recommended casing

- Parent: **A-Vickna**  
- Products: **BoreBro · FlowPart · Kindred · QRPIC · ToolArc** (company-site public names; QRPIC not ImageQR)

### Parent vs child

- **Parent stamp:** more “seal / atelier” — denser, can include small “A·V” monogram  
- **Product stamps:** simpler glyph; optional tiny parent dot or “by A-Vickna” sublabel in lockups only (not inside every favicon)

---

## Mark concepts (draft)

### 1. A-Vickna (parent)

- **Glyph ideas:**  
  - Monogram **V** with a small horizontal bar suggesting a desk / horizon  
  - **A·V** interlocking without looking like Adidas  
  - Wax-seal circle with **V** (echoes Kindred craft, but keep geometry shared with products)  
- **Accent:** workshop green `#2f5d50` or ink-only  
- **Feel:** atelier, personal, calm authority

### 2. BoreBro

- **Glyph:** soft spark / smile arc / tiny joystick nub — playful but adult  
- **Accent:** BoreBro blue `#3a63d8`  
- **Feel:** reset, light, desk toy

### 3. FlowPart

- **Glyph:** three linked nodes / path with one critical-path segment highlighted  
- **Accent:** FlowPart ruby `#4F0606`  
- **Feel:** precise, planning, serious

### 4. Kindred

- **Glyph:** open envelope flap or two overlapping seals (keep simpler than full Kindred UI)  
- **Accent:** warm letter ink (deep rose-brown or Kindred ink if defined)  
- **Feel:** human, soft, literary — still inside stamp format

### 5. QRPIC

- **Glyph:** rounded QR module cluster forming a tiny picture frame / aperture  
- **Accent:** navy `#0b1f3a` on cream/paper  
- **Feel:** technical, clear, honest  
- **Note:** Product codebase may still say ImageQR; company brand uses **QRPIC**

### 6. ToolArc

- **Glyph:** arc / stamp press / clay tool arc (ties to claymorphic brand)  
- **Accent:** ToolArc sage `#5a7863`  
- **Feel:** workbench, utility, trustworthy

---

## Lockups

1. **App icon** — stamp only  
2. **Nav** — stamp + wordmark horizontal  
3. **Footer family strip** — five product stamps in a row + parent  
4. **Social** — stamp on paper texture

---

## Generation plan (when you say go)

1. Lock casing + container radius  
2. Generate parent mark first  
3. Generate five products on same grid template  
4. Review as a **family sheet** (one PNG with all six)  
5. Export SVG/PNG into `A-Vickna/brand/`  
6. Later: drop into each product’s favicon (separate task — needs your OK to edit those repos)

---

## Anti-patterns

- Different corner radii per product  
- One logo 3D glossy, another flat outline  
- Random fonts per wordmark  
- Gradient-only marks that die in favicon size  
- Embedding full robot illustration into every logo
