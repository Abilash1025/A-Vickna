import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'vk-about-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page vk-wrap">
      <p class="vk-eyebrow" data-reveal>About</p>
      <h1 data-reveal>Named Vickna. Built after hours.</h1>
      <p class="vk-lede" data-reveal>
        A-Vickna is a leisure-time software studio — products first, select client work second —
        run by one maker who also ships production web and robotics by day.
      </p>

      <figure class="portrait" data-reveal>
        <img src="/media/hero-still.jpg" alt="Vickna at the desk with tea and a laptop" />
      </figure>

      <article class="story" data-reveal>
        <h2>Why Vickna</h2>
        <p>
          When I was born, my mom had two names ready — <em>Abilasha</em> if I was a girl,
          <em>Vickna Sagar</em> if I was a boy. The nurses asked for the birth-certificate name too
          fast. She panicked and wrote <strong>Abilash</strong>.
        </p>
        <p>
          I kept Abilash for the world and the day job. For this workshop — the software I choose
          freely — I took the name that almost was: <strong>Vickna</strong>.
        </p>
      </article>

      <article class="story" data-reveal>
        <h2>What lives here</h2>
        <p>
          Five products (BoreBro, FlowPart, Kindred, QRPIC, ToolArc) and a studio lane that includes
          client work such as NS Print Mart, ZidFit, and Script Art House — the same craft shown on
          the personal portfolio, curated for a company site.
        </p>
        <a routerLink="/products" class="vk-btn vk-btn--primary">See products</a>
      </article>
    </section>
  `,
  styles: `
    .page {
      padding: clamp(2.5rem, 6vw, 4.5rem) 0 2rem;
    }
    h1 {
      font-size: clamp(2rem, 4vw, 3rem);
      margin: 0.5rem 0 0.75rem;
      max-width: 14ch;
    }
    .portrait {
      margin: 2rem 0;
      border-radius: calc(var(--vk-radius-lg) + 4px);
      overflow: hidden;
      box-shadow: var(--vk-stamp-shadow);
    }
    .portrait img {
      width: 100%;
      max-height: 480px;
      object-fit: cover;
    }
    .story {
      max-width: 42rem;
      margin-bottom: 2rem;
    }
    .story h2 {
      font-size: 1.45rem;
      margin-bottom: 0.7rem;
    }
    .story p {
      color: var(--vk-ink-soft);
      margin-bottom: 0.85rem;
    }
    .story .vk-btn {
      margin-top: 0.4rem;
    }
  `,
})
export class AboutPage {}
