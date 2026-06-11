import { Component, signal } from '@angular/core';
import { CategoryControllerService, CategoryShowDto } from '../../openapi-client';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
  imports: [],
})
export class Categories {
  categories = signal<CategoryShowDto[]>([]);

  constructor(
    private categoryService: CategoryControllerService,
    protected router: Router,
  ) {
    this.getCategories();
    this.router = router;
  }

  getCategories() {
    this.categoryService.getAllCategories().subscribe((data) => {
      this.categories.set(data);
    });
  }
}
