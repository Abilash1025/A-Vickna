import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'vk-shell',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
})
export class ShellComponent {
  readonly links = [
    { href: '#about', label: 'About' },
    { href: '#products', label: 'Products' },
    { href: '#workshop', label: 'Workshop' },
    { href: '#clients', label: 'Clients' },
    { href: '#origin', label: 'Origin' },
    { href: '#contact', label: 'Contact' },
  ];
}
