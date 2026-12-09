import { Component } from '@angular/core';
import { PRODUCTS } from '../../core/data/products';

@Component({
  selector: 'vk-products-page',
  standalone: true,
  templateUrl: './products.page.html',
  styleUrl: './products.page.scss',
})
export class ProductsPage {
  readonly products = PRODUCTS;
}
