import {
  Component,
  DestroyRef,
  Injector,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'vk-shell',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
})
export class ShellComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);

  readonly links = [
    { href: '#about', label: 'About', id: 'about', num: '01' },
    { href: '#products', label: 'Our Products', id: 'products', num: '02' },
    { href: '#clients', label: 'Clients', id: 'clients', num: '03' },
    { href: '#workshop', label: 'Workshop', id: 'workshop', num: '04' },
    { href: '#origin', label: 'Origin', id: 'origin', num: '05' },
    { href: '#contact', label: 'Contact', id: 'contact', num: '06' },
  ];

  readonly activeId = signal<string>('about');
  readonly menuOpen = signal(false);

  toggleMenu(): void {
    this.setMenu(!this.menuOpen());
  }

  closeMenu(): void {
    this.setMenu(false);
  }

  private setMenu(open: boolean): void {
    if (this.menuOpen() === open) return;
    this.menuOpen.set(open);
    if (isPlatformBrowser(this.platformId)) {
      this.document.body.style.overflow = open ? 'hidden' : '';
    }
  }

  constructor() {
    afterNextRender(
      () => {
        this.bindScrollSpy();
      },
      { injector: this.injector }
    );
  }

  private bindScrollSpy(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const sectionIds = this.links.map((l) => l.id);
    let observer: IntersectionObserver | null = null;

    const pickActive = () => {
      const topBar = this.document.querySelector('.top') as HTMLElement | null;
      const offset = (topBar?.offsetHeight ?? 76) + 8;
      // Keep the probe just under the sticky header so hash jumps
      // (scroll-margin ~132px on mobile) still resolve to the target.
      const probeY = offset + 24;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = this.document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          current = id;
          break;
        }
        if (rect.top <= probeY) current = id;
      }

      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = this.document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 96) {
        current = sectionIds[sectionIds.length - 1];
      }

      const hash = (window.location.hash || '').replace(/^#/, '');
      if (hash && sectionIds.includes(hash)) {
        const target = this.document.getElementById(hash);
        if (target) {
          const rect = target.getBoundingClientRect();
          // After a hash jump the target sits just under the sticky nav
          // (scroll-margin can leave top ~132–280px on mobile).
          const nearSticky =
            rect.top >= offset - 80 &&
            rect.top <= offset + 180 &&
            rect.bottom > offset;
          if (nearSticky || window.scrollY < 8) {
            current = hash;
          }
        }
      }

      if (this.activeId() !== current) {
        this.activeId.set(current);
        const navEl = this.document.querySelector('.nav') as HTMLElement | null;
        const activeLink = this.document.querySelector(
          `.nav a[href="#${current}"]`
        ) as HTMLElement | null;
        if (navEl && activeLink) {
          const left =
            activeLink.offsetLeft - (navEl.clientWidth - activeLink.offsetWidth) / 2;
          navEl.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
        }
      }
    };

    observer = new IntersectionObserver(() => pickActive(), {
      root: null,
      rootMargin: '-20% 0px -55% 0px',
      threshold: [0, 0.15, 0.35, 0.55, 0.75],
    });

    const tryObserve = () => {
      let found = 0;
      for (const id of sectionIds) {
        const el = this.document.getElementById(id);
        if (el) {
          observer?.observe(el);
          found += 1;
        }
      }
      return found;
    };

    // Sections may mount after the shell (lazy home). Retry briefly.
    let tries = 0;
    const boot = () => {
      const found = tryObserve();
      pickActive();
      if (found < sectionIds.length && tries < 20) {
        tries += 1;
        window.setTimeout(boot, 120);
      }
    };
    boot();

    const onScroll = () => pickActive();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') this.closeMenu();
    };
    const onResize = () => {
      pickActive();
      if (window.innerWidth > 980) this.closeMenu();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('hashchange', onScroll);
    window.addEventListener('keydown', onKey);

    this.destroyRef.onDestroy(() => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('hashchange', onScroll);
      window.removeEventListener('keydown', onKey);
      this.document.body.style.overflow = '';
    });
  }
}
