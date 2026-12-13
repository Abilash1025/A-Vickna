import { Component, input } from '@angular/core';
import { ABOUT } from '../../core/data/site-content';

@Component({
  selector: 'vk-about-dossier',
  standalone: true,
  templateUrl: './about-dossier.component.html',
  styleUrl: './about-dossier.component.scss',
})
export class AboutDossierComponent {
  readonly about = input.required<typeof ABOUT>();
}
