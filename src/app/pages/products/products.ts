import { Component, signal, Signal } from '@angular/core';
import { ProductControllerService, ProductShowDto } from '../../openapi-client';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-products',
  templateUrl: './products.html',
  styleUrl: './products.scss',
  imports: [MatIcon],
})
export class Products {
  products = signal<ProductShowDto[]>([]);

  constructor(private productService: ProductControllerService) {
    this.getProducts();
  }

  getProducts() {
    this.productService.getAllProducts().subscribe((data) => {
      this.products.set(data);
    });
  }
}
