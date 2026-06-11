import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  CategoryControllerService,
  CategoryDetailDto,
  ProductControllerService,
  ProductDetailDto,
} from '../../openapi-client';

@Component({
  selector: 'app-product-detail',
  imports: [],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail {
  private route = inject(ActivatedRoute);

  id = Number(this.route.snapshot.paramMap.get('id'));

  productDetail = signal<ProductDetailDto | null>(null);
  staus = signal('Nicht Verfügbar');
  statusColor = signal('red')

  constructor(
    private productService: ProductControllerService,
    protected router: Router,
  ) {
    this.getProducts();
  }

  getProducts() {
    this.productService.getProductById(this.id).subscribe((data) => {
      this.productDetail.set(data);
      if (this.productDetail()?.active == true) {
        this.statusColor.set('green');
        this.staus.set('Verfügbar');
      }
    });
  }
}
