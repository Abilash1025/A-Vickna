import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import {
  ABOUT,
  CLIENTS,
  CLIENTS_INTRO,
  CONTACT,
  ORIGIN,
  PRODUCTS,
  PRODUCTS_INTRO,
  WORKSHOP_REELS,
} from '../../core/data/site-content';
import { MotionService } from '../../core/motion/motion.service';
import { AboutDossierComponent } from '../../shared/about-dossier/about-dossier.component';
import {
  HeroReel,
  WorkbenchStageComponent,
} from '../../shared/workbench-stage/workbench-stage.component';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AOS from 'aos';

type CodeToken = { text: string; cls?: 'k' | 's' | 'f' | 'n' };

const HERO_REELS: HeroReel[] = [
  {
    key: 'desk',
    label: 'Desk',
    title: 'Vickna at the workshop desk',
    meta: 'Angular 19 · Private-first',
    src: '/media/hero-loop.mp4',
    poster: '/media/hero-still.jpg',
  },
  {
    key: 'robotics',
    label: 'Robotics',
    title: 'Small robotic arm calibration',
    meta: 'URScript · ROS · 60fps',
    src: '/media/robot-arm-loop.mp4',
    poster: '/media/robot-arm-still.jpg',
  },
  {
    key: 'coding',
    label: 'Code',
    title: 'Late-night product engineering',
    meta: 'TypeScript · NestJS · Laravel',
    src: '/media/coding-loop.mp4',
    poster: '/media/coding-still.jpg',
  },
];

@Component({
  selector: 'vk-home-page',
  standalone: true,
  imports: [FormsModule, WorkbenchStageComponent, AboutDossierComponent],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage implements AfterViewInit {
  private readonly motion = inject(MotionService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly heroText = viewChild<ElementRef<HTMLElement>>('heroText');
  private readonly heroVisual = viewChild<ElementRef<HTMLElement>>('heroVisual');
  private readonly codeTyped = viewChild<ElementRef<HTMLPreElement>>('codeTyped');

  readonly products = PRODUCTS;
  readonly productsIntro = PRODUCTS_INTRO;
  readonly clients = CLIENTS;
  readonly clientsIntro = CLIENTS_INTRO;
  readonly about = ABOUT;
  readonly origin = ORIGIN;
  readonly contact = CONTACT;
  readonly reels = WORKSHOP_REELS;
  readonly heroReels = HERO_REELS;

  readonly activeWorkbenchSlug = signal(PRODUCTS[0].slug);
  readonly activeHeroReelKey = signal<HeroReel['key']>('desk');
  readonly activeWorkbenchProduct = computed(
    () => this.products.find((p) => p.slug === this.activeWorkbenchSlug()) ?? this.products[0]
  );
  readonly activeHeroReel = computed(
    () => this.heroReels.find((r) => r.key === this.activeHeroReelKey()) ?? this.heroReels[0]
  );
  private autoCycleTimer: ReturnType<typeof setInterval> | null = null;

  formName = '';
  formMessage = '';

  private readonly codeTokens: CodeToken[] = [
    { text: '@Component', cls: 'k' },
    { text: '({\n  selector: ' },
    { text: "'vk-product'", cls: 's' },
    { text: ',\n  standalone: ' },
    { text: 'true', cls: 'n' },
    { text: ',\n})\n' },
    { text: 'export class', cls: 'k' },
    { text: ' ' },
    { text: 'ProductPage', cls: 'f' },
    { text: ' {\n  ' },
    { text: 'readonly', cls: 'k' },
    { text: ' status = ' },
    { text: "'production'", cls: 's' },
    { text: ';\n}' },
  ];

  /** How many product outputs are currently revealed (synced with typing). */
  readonly visibleProductCount = signal(0);
  /** Typed code HTML — kept in a signal so change detection does not wipe it. */
  readonly typedHtml = signal<SafeHtml>('');
  readonly codeTypingDone = signal(false);

  private codePlain = '';
  private typingTimer: ReturnType<typeof setTimeout> | null = null;
  private typingObserver: IntersectionObserver | null = null;
  private typingActive = false;
  private typingIndex = 0;

  constructor() {
    this.codePlain = this.codeTokens.map((t) => t.text).join('');
    afterNextRender(() => this.initCodeTyping());
  }

  private aosReady = false;
  private aosFailsafeTimer: ReturnType<typeof setTimeout> | null = null;

  ngAfterViewInit(): void {
    this.muteAllVideos();
    this.animateHeroOnce();
    this.startWorkbenchAutoCycle();

    const unregister = this.motion.registerPageEnhancer(() => {
      this.bindPageMotion();
    });
    // Wait for loader → refreshPageMotion; only seed once if loader already done.
    requestAnimationFrame(() => {
      this.bindPageMotion();
      this.motion.bindVideoVisibility();
      ScrollTrigger.refresh();
    });

    this.destroyRef.onDestroy(() => {
      unregister();
      this.stopCodeTyping();
      this.stopWorkbenchAutoCycle();
      if (this.aosFailsafeTimer) clearTimeout(this.aosFailsafeTimer);
    });
  }

  selectWorkbenchProduct(slug: (typeof PRODUCTS)[number]['slug']): void {
    this.activeWorkbenchSlug.set(slug);
    this.startWorkbenchAutoCycle();
  }

  private startWorkbenchAutoCycle(): void {
    this.stopWorkbenchAutoCycle();
    if (this.motion.prefersReducedMotion || this.products.length < 2) return;
    this.autoCycleTimer = setInterval(() => {
      const current = this.activeWorkbenchSlug();
      const idx = this.products.findIndex((p) => p.slug === current);
      const next = this.products[(idx + 1) % this.products.length];
      if (next) this.activeWorkbenchSlug.set(next.slug);
    }, 7000);
  }

  private stopWorkbenchAutoCycle(): void {
    if (this.autoCycleTimer !== null) {
      clearInterval(this.autoCycleTimer);
      this.autoCycleTimer = null;
    }
  }

  selectHeroReel(key: HeroReel['key']): void {
    if (this.activeHeroReelKey() === key) return;
    this.activeHeroReelKey.set(key);
    requestAnimationFrame(() => {
      this.motion.enforceSilentVideos();
      this.motion.bindVideoVisibility();
    });
  }

  sendWhatsApp(event: Event): void {
    event.preventDefault();
    const name = this.formName.trim();
    const message = this.formMessage.trim();
    if (!name || !message) return;
    const text = encodeURIComponent(`Hi A-Vickna, I'm ${name}. ${message}`);
    window.open(`https://wa.me/${this.contact.whatsapp}?text=${text}`, '_blank', 'noopener');
    this.formName = '';
    this.formMessage = '';
  }

  mailStudio(): string {
    return `mailto:${this.contact.email}?subject=${encodeURIComponent('A-Vickna project inquiry')}`;
  }

  whatsappLink(): string {
    return `https://wa.me/${this.contact.whatsapp}`;
  }

  private initAos(): void {
    if (this.motion.prefersReducedMotion) {
      this.forceAosVisible();
      return;
    }

    if (!this.aosReady) {
      AOS.init({
        duration: 600,
        easing: 'ease-out-cubic',
        once: true,
        offset: 40,
        disableMutationObserver: true,
        throttleDelay: 99,
        debounceDelay: 50,
      });
      this.aosReady = true;
    }

    // Loader can finish after first paint — refresh positions so aos-animate applies.
    requestAnimationFrame(() => {
      AOS.refreshHard();
      ScrollTrigger.refresh();
    });

    if (this.aosFailsafeTimer) clearTimeout(this.aosFailsafeTimer);
    this.aosFailsafeTimer = setTimeout(() => this.forceAosVisible(), 2200);
  }

  /** If AOS never flips a node (race on hard refresh), force it visible. */
  private forceAosVisible(): void {
    const root = this.host.nativeElement as HTMLElement;
    root.querySelectorAll<HTMLElement>('[data-aos]').forEach((el) => {
      if (!el.classList.contains('aos-animate')) {
        el.classList.add('aos-animate');
      }
      if (getComputedStyle(el).opacity === '0') {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
    });
  }

  private muteAllVideos(): void {
    // Mute only — play/pause is handled by MotionService visibility observer.
    this.motion.enforceSilentVideos();
    this.motion.bindVideoVisibility();
  }

  private animateHeroOnce(): void {
    if (this.motion.prefersReducedMotion) return;

    const text = this.heroText()?.nativeElement;
    const visual = this.heroVisual()?.nativeElement;

    if (text) {
      gsap.from(text.children, {
        opacity: 0,
        y: 14,
        duration: 0.9,
        stagger: 0.06,
        ease: 'power3.out',
        delay: 0.06,
      });
    }
    if (visual) {
      gsap.fromTo(
        visual,
        { opacity: 0.65, y: 18, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 1.05, ease: 'power3.out', delay: 0.1 }
      );
    }
  }

  private initCodeTyping(): void {
    const pre = this.resolveCodePre();
    if (!pre) {
      this.typingTimer = setTimeout(() => this.initCodeTyping(), 120);
      return;
    }

    if (this.motion.prefersReducedMotion) {
      this.setTypedHtml(this.codePlain.length);
      this.codeTypingDone.set(true);
      this.visibleProductCount.set(this.products.length);
      return;
    }

    this.visibleProductCount.set(0);
    this.codeTypingDone.set(false);
    this.setTypedHtml(0);

    const start = () => {
      if (this.typingActive) return;
      this.typingActive = true;
      this.runCodeTypingLoop();
    };

    this.typingObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (visible) {
          start();
        } else {
          // Stop the loop off-screen so Angular CD does not fight scroll.
          this.pauseCodeTyping();
        }
      },
      { threshold: 0.05, rootMargin: '80px 0px' }
    );
    this.typingObserver.observe(pre);
  }

  private resolveCodePre(): HTMLPreElement | null {
    const fromSignal = this.codeTyped()?.nativeElement ?? null;
    if (fromSignal) return fromSignal;
    return (this.host.nativeElement as HTMLElement).querySelector(
      'pre.pl__typed'
    ) as HTMLPreElement | null;
  }

  private runCodeTypingLoop(): void {
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
      this.typingTimer = null;
    }

    this.typingIndex = 0;
    this.visibleProductCount.set(0);
    this.codeTypingDone.set(false);
    this.setTypedHtml(0);

    const typeNext = () => {
      if (this.typingIndex >= this.codePlain.length) {
        this.codeTypingDone.set(true);
        this.visibleProductCount.set(this.products.length);
        this.typingTimer = setTimeout(() => this.runCodeTypingLoop(), 1800);
        return;
      }

      this.typingIndex += 1;
      this.setTypedHtml(this.typingIndex);
      this.syncProductOutput();

      const ch = this.codePlain[this.typingIndex - 1] ?? '';
      const delay = ch === '\n' ? 140 : ch === ' ' ? 36 : 34 + Math.floor(Math.random() * 24);
      this.typingTimer = setTimeout(typeNext, delay);
    };

    this.typingTimer = setTimeout(typeNext, 200);
  }

  private syncProductOutput(): void {
    const total = this.products.length;
    if (!total || !this.codePlain.length) return;

    const progress = this.typingIndex / this.codePlain.length;
    const count = Math.min(total, Math.max(0, Math.ceil(progress * total)));
    if (count !== this.visibleProductCount()) {
      this.visibleProductCount.set(count);
    }
  }

  private setTypedHtml(count: number): void {
    this.typedHtml.set(this.sanitizer.bypassSecurityTrustHtml(this.renderTypedHtml(count)));
  }

  private renderTypedHtml(count: number): string {
    let remaining = count;
    let html = '';

    for (const token of this.codeTokens) {
      if (remaining <= 0) break;
      const slice = token.text.slice(0, remaining);
      remaining -= slice.length;
      const escaped = slice
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      html += token.cls ? `<span class="${token.cls}">${escaped}</span>` : escaped;
    }

    return html;
  }

  private pauseCodeTyping(): void {
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
      this.typingTimer = null;
    }
    this.typingActive = false;
  }

  private stopCodeTyping(): void {
    this.pauseCodeTyping();
    this.typingObserver?.disconnect();
    this.typingObserver = null;
  }

  private bindPageMotion(): void {
    ScrollTrigger.getAll()
      .filter((t) => String(t.vars.id || '').startsWith('vk-'))
      .forEach((t) => t.kill());
    // Init/refresh AOS after loader motion refresh so sections are not stuck opacity:0.
    this.initAos();
    this.animateOriginOnce();
  }

  /** Origin V4: circular video + story stagger — no seal rotation. */
  private animateOriginOnce(): void {
    const root = this.host.nativeElement.querySelector('#origin') as HTMLElement | null;
    if (!root) return;

    const orb = root.querySelector('.origin__orb');
    const glow = root.querySelector('.origin__orb-glow');
    const marks = root.querySelectorAll('.origin__marks > *');
    const label = root.querySelector('.origin__seal-label');
    const lines = root.querySelectorAll('.story-line');
    if (!orb || !lines.length) return;

    const targets = [glow, orb, ...Array.from(marks), label, ...Array.from(lines)].filter(
      Boolean
    ) as Element[];

    if (this.motion.prefersReducedMotion) {
      gsap.set(targets, { clearProps: 'all', opacity: 1, y: 0, scale: 1 });
      return;
    }

    // immediateRender:false — do not hide content before ScrollTrigger arms (fixes blank refresh).
    gsap
      .timeline({
        defaults: { ease: 'power3.out', immediateRender: false },
        scrollTrigger: {
          id: 'vk-origin',
          trigger: root,
          start: 'top 72%',
          once: true,
          // If already in view on refresh/hash, still play.
          toggleActions: 'play none none none',
        },
      })
      .fromTo(glow, { scale: 0.65, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7 }, 0)
      .fromTo(orb, { scale: 0.88, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9 }, 0.05)
      .fromTo(
        marks,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.08 },
        '-=0.4'
      )
      .fromTo(label, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, '-=0.25')
      .fromTo(
        lines,
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.12 },
        '-=0.2'
      );

    gsap.to(glow, {
      scale: 1.06,
      opacity: 0.9,
      duration: 3.4,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      scrollTrigger: {
        id: 'vk-origin-glow',
        trigger: root,
        start: 'top 80%',
        once: true,
      },
    });
  }
}
