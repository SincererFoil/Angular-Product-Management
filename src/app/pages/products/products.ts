import { Component, signal, Signal } from '@angular/core';
import { ProductControllerService, ProductShowDto } from '../../openapi-client';

@Component({
  selector: 'app-products',
  templateUrl: './products.html',
  styleUrl: './products.scss',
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
