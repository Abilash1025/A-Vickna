import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { STUDIO_CASES } from '../../core/data/studio';

@Component({
  selector: 'vk-studio-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page vk-wrap">
      <p class="vk-eyebrow" data-reveal>Studio</p>
      <h1 data-reveal>Client craft, same bar as the products</h1>
      <p class="vk-lede" data-reveal>
        Selected work from freelance and client builds — also reflected on the personal portfolio.
        Not every academic project: the pieces that prove brand-first shipping.
      </p>

      <div class="cases">
        @for (c of cases; track c.name) {
          <article class="case" data-reveal>
            <p class="kind">{{ c.kind }}</p>
            <h2>{{ c.name }}</h2>
            <p>{{ c.blurb }}</p>
            <a
              [href]="c.href"
              [attr.target]="c.href.startsWith('http') ? '_blank' : null"
              rel="noopener"
              >{{ c.href.startsWith('http') ? 'Visit live site' : 'Link soon' }}</a
            >
          </article>
        }
      </div>

      <div class="cta" data-reveal>
        <h2>Have a brand that needs a site?</h2>
        <p>Discovery → design system → build → ship. Angular-first, motion with a job.</p>
        <a routerLink="/contact" class="vk-btn vk-btn--primary">Start a project</a>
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
      max-width: 16ch;
    }
    .cases {
      margin-top: 2.25rem;
      display: grid;
      gap: 1rem;
    }
    .case {
      padding: 1.25rem 0;
      border-bottom: 1px solid var(--vk-line);
    }
    .kind {
      font-family: var(--vk-font-mono);
      font-size: 0.72rem;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--vk-muted);
      margin-bottom: 0.4rem;
    }
    h2 {
      font-size: 1.4rem;
      margin-bottom: 0.4rem;
    }
    .case p:not(.kind) {
      color: var(--vk-ink-soft);
      max-width: 42rem;
      margin-bottom: 0.7rem;
    }
    .case a {
      font-weight: 600;
      color: var(--vk-accent);
    }
    .cta {
      margin-top: 2.5rem;
      padding: 1.5rem;
      border-radius: var(--vk-radius-lg);
      border: 1px solid var(--vk-line);
      background: color-mix(in srgb, var(--vk-white) 70%, var(--vk-paper));
    }
    .cta p {
      color: var(--vk-ink-soft);
      margin: 0.5rem 0 1rem;
    }
  `,
})
export class StudioPage {
  readonly cases = STUDIO_CASES;
}
