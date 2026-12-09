import { AfterViewInit, Component, ElementRef, output, viewChild } from '@angular/core';
import { gsap } from 'gsap';

@Component({
  selector: 'vk-loader',
  standalone: true,
  template: `
    <div class="loader" [class.is-done]="done" aria-hidden="true">
      <div class="loader__plate" #stamp>
        <img src="/brand/logos/a-vickna.jpg" width="88" height="88" alt="" />
      </div>
      <p class="loader__name" #name>A-Vickna</p>
      <p class="loader__sub" #sub>Pressing the workshop open…</p>
    </div>
  `,
  styles: `
    .loader {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: grid;
      place-content: center;
      justify-items: center;
      gap: 0.85rem;
      background:
        radial-gradient(ellipse 70% 50% at 50% 0%, rgba(47, 93, 80, 0.08), transparent 55%),
        #ffffff;
      color: var(--vk-ink, #0c1612);
      transition:
        opacity 0.7s var(--vk-ease, cubic-bezier(0.22, 1, 0.36, 1)),
        visibility 0.7s;
    }
    .loader.is-done {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .loader__plate {
      padding: 0.55rem;
      border-radius: 22px;
      background: #ffffff;
      border: 1px solid var(--vk-line, #e2e8e5);
      box-shadow: var(--vk-elev-2, 0 12px 40px rgba(12, 22, 18, 0.08));
    }
    .loader__plate img {
      width: 88px;
      height: 88px;
      border-radius: 16px;
      object-fit: cover;
      display: block;
    }
    .loader__name {
      margin: 0;
      font-family: var(--vk-font-display);
      font-size: 1.6rem;
      font-weight: 800;
      letter-spacing: -0.04em;
      color: var(--vk-ink, #0c1612);
      background: none;
      -webkit-text-fill-color: var(--vk-ink, #0c1612);
    }
    .loader__sub {
      margin: 0;
      font-family: var(--vk-font-mono);
      font-size: 0.72rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--vk-muted, #6a7871);
    }
  `,
})
export class LoaderComponent implements AfterViewInit {
  readonly finished = output<void>();
  done = false;

  private readonly stamp = viewChild.required<ElementRef<HTMLElement>>('stamp');
  private readonly name = viewChild.required<ElementRef<HTMLElement>>('name');
  private readonly sub = viewChild.required<ElementRef<HTMLElement>>('sub');

  ngAfterViewInit(): void {
    const stamp = this.stamp().nativeElement;
    const name = this.name().nativeElement;
    const sub = this.sub().nativeElement;
    gsap.set([stamp, name, sub], { opacity: 0 });
    gsap.set(stamp, { scale: 0.7, rotate: -8 });
    gsap
      .timeline({
        onComplete: () => {
          this.done = true;
          this.finished.emit();
        },
      })
      .to(stamp, { opacity: 1, scale: 1, rotate: 0, duration: 0.75, ease: 'power3.out' })
      .to(name, { opacity: 1, duration: 0.4 }, '-=0.25')
      .to(sub, { opacity: 1, duration: 0.35 }, '-=0.2')
      .to({}, { duration: 0.4 });
  }
}
