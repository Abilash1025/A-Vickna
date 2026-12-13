import { Component, OnInit, inject } from '@angular/core';
import { ShellComponent } from './layout/shell/shell.component';
import { LoaderComponent } from './shared/loader/loader.component';
import { MotionService } from './core/motion/motion.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ShellComponent, LoaderComponent],
  template: `
    <vk-loader (finished)="onLoaded()" />
    <vk-shell />
  `,
  styles: `:host { display: block; min-height: 100vh; }`,
})
export class AppComponent implements OnInit {
  private readonly motion = inject(MotionService);

  ngOnInit(): void {
    this.motion.init();
  }

  onLoaded(): void {
    // After the stamp loader clears, re-arm scroll motion + AOS against final layout.
    this.motion.refreshPageMotion();
    requestAnimationFrame(() => this.motion.refreshPageMotion());
  }
}
