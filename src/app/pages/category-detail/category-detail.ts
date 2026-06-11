import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryControllerService, CategoryDetailDto } from '../../openapi-client';

@Component({
  selector: 'app-category-detail',
  imports: [],
  templateUrl: './category-detail.html',
  styleUrl: './category-detail.scss',
})
export class CategoryDetail {
  private route = inject(ActivatedRoute);

  id = Number(this.route.snapshot.paramMap.get('id'));

  categoryDetail = signal<CategoryDetailDto | null>(null);
  statusText = signal("Nicht Verfügbar");
  statusColor = signal('red')

  constructor(
    private categoryService: CategoryControllerService,
    protected router: Router,
  ) {
    this.getProducts();
  }

  getProducts() {
    this.categoryService.getCategoryById(this.id).subscribe((data) => {
      this.categoryDetail.set(data);
      if (this.categoryDetail()?.active == true) {
        this.statusColor.set('green')
        this.statusText.set('Verfügbar');

      }
    })
  }
}

