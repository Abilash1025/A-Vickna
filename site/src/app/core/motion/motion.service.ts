import { Injectable, inject, PLATFORM_ID, DestroyRef } from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  private lenis: Lenis | null = null;
  private tickerFn: ((time: number) => void) | null = null;
  private reduced = false;
  private magnetCleanups: Array<() => void> = [];
  private pageEnhancers: Array<() => void> = [];
  private videoObserver: MutationObserver | null = null;
  private anchorClickHandler: ((e: MouseEvent) => void) | null = null;

  init(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.registerPlugin(ScrollTrigger);
    this.enforceSilentVideos();
    this.bindAnchorScroll();

    if (!this.reduced) {
      this.lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      this.tickerFn = (time: number) => this.lenis?.raf(time * 1000);
      gsap.ticker.add(this.tickerFn);
      gsap.ticker.lagSmoothing(0);
      this.lenis.on('scroll', ScrollTrigger.update);
    }

    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => queueMicrotask(() => this.refreshPageMotion()));

    this.destroyRef.onDestroy(() => this.destroy());
    queueMicrotask(() => this.refreshPageMotion());
  }

  /** Smooth-scroll to a section id (works with Lenis). */
  scrollToId(id: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const el = this.document.getElementById(id);
    if (!el) return;

    const nav = this.document.querySelector('.top') as HTMLElement | null;
    const offset = -((nav?.offsetHeight ?? 76) + 12);

    if (this.lenis) {
      this.lenis.scrollTo(el, { offset, duration: 1.15 });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: this.reduced ? 'auto' : 'smooth' });
    }
  }

  private bindAnchorScroll(): void {
    if (this.anchorClickHandler) return;

    this.anchorClickHandler = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#' || href.startsWith('#!')) return;

      const id = decodeURIComponent(href.slice(1));
      if (!id || !this.document.getElementById(id)) return;

      e.preventDefault();
      this.scrollToId(id);
      history.pushState(null, '', href);
    };

    this.document.addEventListener('click', this.anchorClickHandler);
  }

  /** Keep every <video> muted — no audio on this site. */
  enforceSilentVideos(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const silence = (video: HTMLVideoElement) => {
      video.muted = true;
      video.defaultMuted = true;
      video.volume = 0;
      video.setAttribute('muted', '');
      video.setAttribute('playsinline', '');
      video.removeAttribute('controls');
    };

    const silenceAll = () => {
      this.document.querySelectorAll('video').forEach((node) => {
        const video = node as HTMLVideoElement;
        silence(video);
        if (!video.dataset['vkSilent']) {
          video.dataset['vkSilent'] = '1';
          video.addEventListener('volumechange', () => silence(video));
          video.addEventListener('play', () => silence(video));
        }
      });
    };

    silenceAll();

    if (!this.videoObserver && this.document.body) {
      this.videoObserver = new MutationObserver(() => silenceAll());
      this.videoObserver.observe(this.document.body, { childList: true, subtree: true });
    }
  }

  /** Register page-specific GSAP/Swiper enhancers re-run after each motion refresh. */
  registerPageEnhancer(fn: () => void): () => void {
    this.pageEnhancers.push(fn);
    return () => {
      this.pageEnhancers = this.pageEnhancers.filter((x) => x !== fn);
    };
  }

  get prefersReducedMotion(): boolean {
    return this.reduced;
  }

  refreshPageMotion(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    ScrollTrigger.getAll().forEach((t) => t.kill());
    this.clearMagnets();
    this.enforceSilentVideos();
    this.revealPage();
    this.bindMagnets();
    this.marquee();
    this.pageEnhancers.forEach((fn) => {
      try {
        fn();
      } catch {
        /* ignore enhancer errors */
      }
    });
    ScrollTrigger.refresh();
  }

  revealPage(): void {
    const root = this.document.querySelector('main');
    if (!root) return;
    const items = root.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!items.length) return;

    if (this.reduced) {
      items.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    gsap.set(items, { opacity: 0, y: 36 });
    ScrollTrigger.batch(items, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.07,
          ease: 'power3.out',
          overwrite: true,
        });
      },
    });
  }

  stampIn(el: HTMLElement | null): void {
    if (!el || !isPlatformBrowser(this.platformId) || this.reduced) return;
    gsap.fromTo(
      el,
      { opacity: 0, scale: 0.82, rotate: -6 },
      { opacity: 1, scale: 1, rotate: 0, duration: 1, ease: 'power3.out' }
    );
  }

  private marquee(): void {
    if (this.reduced) return;
    const track = this.document.querySelector<HTMLElement>('[data-marquee-track]');
    if (!track) return;
    gsap.to(track, {
      xPercent: -50,
      duration: 28,
      ease: 'none',
      repeat: -1,
    });
  }

  private bindMagnets(): void {
    if (this.reduced) return;
    this.document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((btn) => {
      const move = (e: PointerEvent) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        gsap.to(btn, { x: x * 0.22, y: y * 0.22, duration: 0.35, ease: 'power3.out' });
      };
      const leave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: 'power3.out' });
      btn.addEventListener('pointermove', move);
      btn.addEventListener('pointerleave', leave);
      this.magnetCleanups.push(() => {
        btn.removeEventListener('pointermove', move);
        btn.removeEventListener('pointerleave', leave);
      });
    });
  }

  private clearMagnets(): void {
    this.magnetCleanups.forEach((fn) => fn());
    this.magnetCleanups = [];
  }

  private destroy(): void {
    this.clearMagnets();
    if (this.anchorClickHandler) {
      this.document.removeEventListener('click', this.anchorClickHandler);
      this.anchorClickHandler = null;
    }
    this.videoObserver?.disconnect();
    this.videoObserver = null;
    if (this.tickerFn) gsap.ticker.remove(this.tickerFn);
    this.lenis?.destroy();
    ScrollTrigger.getAll().forEach((t) => t.kill());
    this.lenis = null;
    this.tickerFn = null;
  }
}
