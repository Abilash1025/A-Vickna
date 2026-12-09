import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  inject,
  viewChild,
} from '@angular/core';
import gsap from 'gsap';
import { MotionService } from '../../core/motion/motion.service';

@Component({
  selector: 'vk-hero-stage',
  standalone: true,
  templateUrl: './hero-stage.component.html',
  styleUrl: './hero-stage.component.scss',
})
export class HeroStageComponent implements AfterViewInit {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private readonly motion = inject(MotionService);
  private readonly zone = inject(NgZone);

  private readonly root = viewChild<ElementRef<HTMLElement>>('stageRoot');
  private readonly world = viewChild<ElementRef<HTMLElement>>('world');
  private readonly dust = viewChild<ElementRef<HTMLCanvasElement>>('dust');

  private statusTimer: ReturnType<typeof setInterval> | null = null;
  private statusIndex = 0;
  private raf = 0;
  private pointerX = 0;
  private pointerY = 0;
  private targetX = 0;
  private targetY = 0;
  private dustParts: Array<{ x: number; y: number; r: number; s: number; a: number }> = [];

  readonly statuses = [
    'Engineers coding · Angular products',
    'Design reviewing · Kindred surfaces',
    'Lead shipping · A-Vickna live',
    'APIs online · NestJS · Laravel',
    'Workshop open · private-first software',
  ];

  statusLabel = this.statuses[0];

  ngAfterViewInit(): void {
    this.muteVideos();
    this.playEntrance();
    this.startStatusCycle();
    this.setupDust();
    this.startParallaxLoop();

    this.destroyRef.onDestroy(() => {
      if (this.statusTimer) clearInterval(this.statusTimer);
      cancelAnimationFrame(this.raf);
      gsap.killTweensOf(this.host.nativeElement.querySelectorAll('[data-depth], .vk-stage__char, .vk-stage__win, .vk-stage__toast, .vk-stage__chip, .vk-stage__brand-wall, .vk-stage__board'));
    });
  }

  onPointer(event: PointerEvent): void {
    const root = this.root()?.nativeElement;
    if (!root || this.motion.prefersReducedMotion) return;
    const rect = root.getBoundingClientRect();
    this.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    this.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  }

  onPointerLeave(): void {
    this.targetX = 0;
    this.targetY = 0;
  }

  private muteVideos(): void {
    const el = this.host.nativeElement as HTMLElement;
    el.querySelectorAll('video').forEach((video) => {
      video.muted = true;
      video.defaultMuted = true;
      video.volume = 0;
      void video.play().catch(() => undefined);
    });
  }

  private playEntrance(): void {
    const root = this.root()?.nativeElement;
    if (!root) return;

    if (this.motion.prefersReducedMotion) {
      root.classList.add('is-ready');
      return;
    }

    const q = (sel: string) => root.querySelectorAll(sel);

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => root.classList.add('is-ready'),
    });

    tl.fromTo(q('.vk-stage__room'), { scale: 1.08, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 1.35 }, 0)
      .fromTo(q('.vk-stage__brand-wall'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8 }, 0.25)
      .fromTo(
        q('.vk-stage__board'),
        { opacity: 0, y: 24, rotate: -2 },
        { opacity: 1, y: 0, rotate: 0, duration: 0.9 },
        0.35
      )
      .fromTo(
        q('.vk-stage__char'),
        { opacity: 0, y: 40, filter: 'blur(6px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.05, stagger: 0.14 },
        0.4
      )
      .fromTo(
        q('.vk-stage__win, .vk-stage__toast, .vk-stage__chip'),
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.07 },
        0.75
      )
      .fromTo(q('.vk-stage__bar'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.55 }, 0.95);

    gsap.to(q('.vk-stage__char--coder'), {
      y: '-=7',
      duration: 3.2,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
    });
    gsap.to(q('.vk-stage__char--designer'), {
      y: '-=5',
      duration: 3.8,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      delay: 0.4,
    });
    gsap.to(q('.vk-stage__char--lead'), {
      y: '-=6',
      duration: 3.5,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      delay: 0.8,
    });
    gsap.to(q('.vk-stage__board'), {
      y: '-=8',
      rotate: 1.2,
      duration: 4.6,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
    });
  }

  private startStatusCycle(): void {
    if (this.motion.prefersReducedMotion) return;

    this.statusTimer = setInterval(() => {
      this.statusIndex = (this.statusIndex + 1) % this.statuses.length;
      this.statusLabel = this.statuses[this.statusIndex];
      const steps = Array.from(
        (this.host.nativeElement as HTMLElement).querySelectorAll('.vk-stage__steps i')
      ) as HTMLElement[];
      steps.forEach((el, i) => el.classList.toggle('is-on', i <= this.statusIndex));
    }, 3400);
  }

  private startParallaxLoop(): void {
    if (this.motion.prefersReducedMotion) return;

    this.zone.runOutsideAngular(() => {
      const tick = () => {
        this.pointerX += (this.targetX - this.pointerX) * 0.06;
        this.pointerY += (this.targetY - this.pointerY) * 0.06;

        const layers = (this.host.nativeElement as HTMLElement).querySelectorAll<HTMLElement>(
          '[data-depth]'
        );
        layers.forEach((layer) => {
          const depth = Number(layer.dataset['depth'] || 0);
          const x = this.pointerX * depth * -22;
          const y = this.pointerY * depth * -14;
          layer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        });

        this.paintDust();
        this.raf = requestAnimationFrame(tick);
      };
      this.raf = requestAnimationFrame(tick);
    });
  }

  private setupDust(): void {
    const canvas = this.dust()?.nativeElement;
    const root = this.root()?.nativeElement;
    if (!canvas || !root || this.motion.prefersReducedMotion) return;

    const resize = () => {
      const rect = root.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      this.dustParts = Array.from({ length: 42 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 0.6 + Math.random() * 1.8,
        s: 0.15 + Math.random() * 0.45,
        a: 0.08 + Math.random() * 0.18,
      }));
    };

    resize();
    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    this.destroyRef.onDestroy(() => window.removeEventListener('resize', onResize));
  }

  private paintDust(): void {
    const canvas = this.dust()?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of this.dustParts) {
      p.y -= p.s;
      p.x += Math.sin(p.y * 0.01) * 0.25;
      if (p.y < -4) {
        p.y = canvas.height + 4;
        p.x = Math.random() * canvas.width;
      }
      ctx.beginPath();
      ctx.fillStyle = `rgba(47, 93, 80, ${p.a})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
