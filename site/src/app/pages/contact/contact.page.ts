import { Component } from '@angular/core';

@Component({
  selector: 'vk-contact-page',
  standalone: true,
  template: `
    <section class="page vk-wrap">
      <p class="vk-eyebrow" data-reveal>Contact</p>
      <h1 data-reveal>Write to the workshop</h1>
      <p class="vk-lede" data-reveal>
        Product feedback or a studio brief — same energy, different subject line. Public email and
        WhatsApp can be locked in later; placeholders below for now.
      </p>

      <div class="cards">
        <a class="card" href="mailto:hello@a-vickna.example?subject=Studio%20project" data-reveal>
          <span class="label">Studio</span>
          <strong>Start a client project</strong>
          <p>Brand site, product UI, Angular builds with intentional motion.</p>
        </a>
        <a class="card" href="mailto:hello@a-vickna.example?subject=Product%20feedback" data-reveal>
          <span class="label">Our Products</span>
          <strong>Send product feedback</strong>
          <p>Ideas, bugs, or “when is this live?” for BoreBro, FlowPart, Kindred, QRPIC, ToolArc.</p>
        </a>
      </div>
    </section>
  `,
  styles: `
    .page {
      padding: clamp(2.5rem, 6vw, 4.5rem) 0 2rem;
    }
    h1 {
      font-size: clamp(2rem, 4vw, 3rem);
      margin: 0.5rem 0 0.75rem;
    }
    .cards {
      margin-top: 2rem;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
    }
    .card {
      display: grid;
      gap: 0.45rem;
      padding: 1.35rem;
      border-radius: var(--vk-radius-lg);
      border: 1px solid var(--vk-line);
      background: color-mix(in srgb, var(--vk-white) 75%, var(--vk-paper));
      transition:
        transform 220ms var(--vk-ease),
        border-color 220ms var(--vk-ease);
    }
    .card:hover {
      transform: translateY(-2px);
      border-color: var(--vk-accent);
    }
    .label {
      font-family: var(--vk-font-mono);
      font-size: 0.72rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--vk-muted);
    }
    strong {
      font-family: var(--vk-font-display);
      font-size: 1.25rem;
      letter-spacing: -0.02em;
    }
    .card p {
      color: var(--vk-ink-soft);
      font-size: 0.95rem;
    }
    @media (max-width: 720px) {
      .cards {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ContactPage {}
