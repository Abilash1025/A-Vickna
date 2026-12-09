import { Injectable, inject, PLATFORM_ID, DestroyRef } from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  private reduced = false;
  private magnetCleanups: Array<() => void> = [];
  private pageEnhancers: Array<() => void> = [];
  private videoObserver: MutationObserver | null = null;
  private videoViewObserver: IntersectionObserver | null = null;
  private silenceTimer: ReturnType<typeof setTimeout> | null = null;
  private anchorClickHandler: ((e: MouseEvent) => void) | null = null;

  init(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.registerPlugin(ScrollTrigger);
    // Native scroll only — Lenis smooth-wheel was causing the sticky hitch.
    this.enforceSilentVideos();
    this.bindVideoVisibility();
    this.bindAnchorScroll();

    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => queueMicrotask(() => this.refreshPageMotion()));

    this.destroyRef.onDestroy(() => this.destroy());
    queueMicrotask(() => this.refreshPageMotion());
  }

  /** Scroll to a section id (native — no Lenis lag). */
  scrollToId(id: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const el = this.document.getElementById(id);
    if (!el) return;

    const nav = this.document.querySelector('.top') as HTMLElement | null;
    const offset = -((nav?.offsetHeight ?? 76) + 12);
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: this.reduced ? 'auto' : 'smooth' });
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

    const wire = (video: HTMLVideoElement) => {
      silence(video);
      if (video.dataset['vkSilent']) return;
      video.dataset['vkSilent'] = '1';
      video.addEventListener('volumechange', () => silence(video));
      video.addEventListener('play', () => silence(video));
      this.observeVideo(video);
    };

    this.document.querySelectorAll('video').forEach((node) => wire(node as HTMLVideoElement));

    if (!this.videoObserver && this.document.body) {
      // Only react to added <video> nodes — typing/AOS DOM churn must not re-scan the page.
      this.videoObserver = new MutationObserver((records) => {
        let found = false;
        for (const record of records) {
          record.addedNodes.forEach((node) => {
            if (node instanceof HTMLVideoElement) {
              wire(node);
              found = true;
            } else if (node instanceof HTMLElement) {
              node.querySelectorAll?.('video').forEach((v) => {
                wire(v as HTMLVideoElement);
                found = true;
              });
            }
          });
        }
        if (found) {
          if (this.silenceTimer) clearTimeout(this.silenceTimer);
          this.silenceTimer = setTimeout(() => this.bindVideoVisibility(), 60);
        }
      });
      this.videoObserver.observe(this.document.body, { childList: true, subtree: true });
    }
  }

  /** Play videos only while roughly on-screen — all-at-once autoplay stalls scroll. */
  bindVideoVisibility(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    if (!this.videoViewObserver) {
      this.videoViewObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const video = entry.target as HTMLVideoElement;
            if (entry.isIntersecting && entry.intersectionRatio > 0.08) {
              video.muted = true;
              if (video.readyState < 2 && video.dataset['vkLoaded'] !== '1') {
                video.dataset['vkLoaded'] = '1';
                video.preload = 'auto';
                video.load();
              }
              void video.play().catch(() => undefined);
            } else if (!video.paused) {
              video.pause();
            }
          }
        },
        { root: null, rootMargin: '160px 0px', threshold: [0, 0.08, 0.25] }
      );
    }

    this.document.querySelectorAll('video').forEach((node) => this.observeVideo(node as HTMLVideoElement));
  }

  private observeVideo(video: HTMLVideoElement): void {
    if (!this.videoViewObserver || video.dataset['vkView'] === '1') return;
    video.dataset['vkView'] = '1';
    // Avoid decoding every reel up-front; load when near viewport.
    if (!video.hasAttribute('preload') || video.getAttribute('preload') === 'auto') {
      video.preload = 'metadata';
    }
    this.videoViewObserver.observe(video);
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
    this.bindVideoVisibility();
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
    // Defer refresh so layout/images settle — immediate refresh mid-frame feels like a hitch.
    requestAnimationFrame(() => ScrollTrigger.refresh());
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
    if (this.silenceTimer) clearTimeout(this.silenceTimer);
    this.silenceTimer = null;
    this.videoObserver?.disconnect();
    this.videoObserver = null;
    this.videoViewObserver?.disconnect();
    this.videoViewObserver = null;
    ScrollTrigger.getAll().forEach((t) => t.kill());
  }
}
