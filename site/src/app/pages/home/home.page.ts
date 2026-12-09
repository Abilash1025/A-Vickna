import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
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
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AOS from 'aos';

type CodeToken = { text: string; cls?: 'k' | 's' | 'f' | 'n' };

@Component({
  selector: 'vk-home-page',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage implements AfterViewInit {
  private readonly motion = inject(MotionService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly brandMark = viewChild<ElementRef<HTMLElement>>('brandMark');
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

  ngAfterViewInit(): void {
    this.muteAllVideos();
    this.animateHeroOnce();
    this.initAos();

    const unregister = this.motion.registerPageEnhancer(() => {
      this.bindPageMotion();
      AOS.refreshHard();
    });
    requestAnimationFrame(() => {
      this.bindPageMotion();
      ScrollTrigger.refresh();
      AOS.refreshHard();
    });

    this.destroyRef.onDestroy(() => {
      unregister();
      this.stopCodeTyping();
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
    if (this.motion.prefersReducedMotion) return;
    AOS.init({
      duration: 750,
      easing: 'ease-out-cubic',
      once: true,
      offset: 48,
      disable: false,
    });
  }

  private muteAllVideos(): void {
    this.motion.enforceSilentVideos();
    this.host.nativeElement.querySelectorAll('video').forEach((video: HTMLVideoElement) => {
      video.muted = true;
      video.defaultMuted = true;
      video.volume = 0;
      void video.play().catch(() => undefined);
    });
  }

  private animateHeroOnce(): void {
    if (this.motion.prefersReducedMotion) return;

    const text = this.heroText()?.nativeElement;
    const visual = this.heroVisual()?.nativeElement;
    const brand = this.brandMark()?.nativeElement;

    if (text) {
      gsap.from(text.children, {
        opacity: 0,
        y: 14,
        duration: 0.95,
        stagger: 0.07,
        ease: 'power3.out',
        delay: 0.08,
      });
    }
    if (brand) {
      gsap.from(brand, {
        opacity: 0,
        y: 10,
        duration: 0.9,
        ease: 'power3.out',
      });
    }
    if (visual) {
      gsap.fromTo(
        visual,
        { opacity: 0.7, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 1.25, ease: 'power2.out' }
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
        if (entries.some((e) => e.isIntersecting)) start();
      },
      { threshold: 0.05, rootMargin: '120px 0px' }
    );
    this.typingObserver.observe(pre);

    this.typingTimer = setTimeout(start, 400);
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

  private stopCodeTyping(): void {
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
      this.typingTimer = null;
    }
    this.typingObserver?.disconnect();
    this.typingObserver = null;
  }

  private bindPageMotion(): void {
    ScrollTrigger.getAll()
      .filter((t) => String(t.vars.id || '').startsWith('vk-'))
      .forEach((t) => t.kill());

    if (this.motion.prefersReducedMotion) return;

    const visual = this.heroVisual()?.nativeElement;
    if (visual) {
      gsap.to(visual, {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          id: 'vk-hero-parallax',
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }

    const cases = Array.from(
      (this.host.nativeElement as HTMLElement).querySelectorAll('.pcase')
    ) as HTMLElement[];

    cases.forEach((el, i) => {
      const frames = el.querySelector('.pcase__frames') as HTMLElement | null;
      if (!frames) return;
      gsap.fromTo(
        frames,
        { y: 20 },
        {
          y: -8,
          ease: 'none',
          scrollTrigger: {
            id: `vk-pcase-${i}`,
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );
    });
  }
}
