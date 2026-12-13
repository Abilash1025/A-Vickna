import { Component, input } from '@angular/core';
import { Product } from '../../core/data/products';

export interface HeroReel {
  key: 'desk' | 'robotics' | 'coding';
  label: string;
  title: string;
  meta: string;
  src: string;
  poster: string;
}

@Component({
  selector: 'vk-workbench-stage',
  standalone: true,
  templateUrl: './workbench-stage.component.html',
  styleUrl: './workbench-stage.component.scss',
})
export class WorkbenchStageComponent {
  readonly product = input.required<Product>();
}
