import { Component, signal, Signal } from '@angular/core';
import { ProductControllerService, ProductShowDto } from '../../openapi-client';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  templateUrl: './products.html',
  styleUrl: './products.scss',
  imports: [],
})
export class Products {
  products = signal<ProductShowDto[]>([]);

  constructor(
    private productService: ProductControllerService,
    protected router: Router) {
    this.getProducts();
    this.router = router;
  }

  getProducts() {
    this.productService.getAllProducts().subscribe((data) => {
      this.products.set(data);
    });
  }
}
