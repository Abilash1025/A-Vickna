import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ABOUT,
  CLIENTS,
  CONTACT,
  ORIGIN,
  PRODUCTS,
  WORKSHOP_REELS,
} from '../../core/data/site-content';
import { MotionService } from '../../core/motion/motion.service';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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
  private readonly brandMark = viewChild<ElementRef<HTMLElement>>('brandMark');
  private readonly heroText = viewChild<ElementRef<HTMLElement>>('heroText');
  private readonly heroVisual = viewChild<ElementRef<HTMLElement>>('heroVisual');

  readonly products = PRODUCTS;
  readonly clients = CLIENTS;
  readonly about = ABOUT;
  readonly origin = ORIGIN;
  readonly contact = CONTACT;
  readonly reels = WORKSHOP_REELS;

  formName = '';
  formMessage = '';

  ngAfterViewInit(): void {
    this.muteAllVideos();
    this.animateHeroOnce();

    const unregister = this.motion.registerPageEnhancer(() => this.bindPageMotion());
    requestAnimationFrame(() => {
      this.bindPageMotion();
      ScrollTrigger.refresh();
    });

    this.destroyRef.onDestroy(() => unregister());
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

  private bindPageMotion(): void {
    ScrollTrigger.getAll()
      .filter((t) => String(t.vars.id || '').startsWith('vk-'))
      .forEach((t) => t.kill());

    if (this.motion.prefersReducedMotion) return;

    const visual = this.heroVisual()?.nativeElement;
    if (visual) {
      gsap.to(visual, {
        yPercent: -8,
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
      const shot = el.querySelector('.pcase__shot') as HTMLElement | null;
      if (!shot) return;
      gsap.fromTo(
        shot,
        { y: 28 },
        {
          y: -12,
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
