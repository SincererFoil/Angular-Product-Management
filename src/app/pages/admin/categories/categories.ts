import { Component, inject, signal } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import {
  CategoryControllerService,
  CategoryCreateDto,
  CategoryShowDto,
  CategoryUpdateDto,
} from '../../../openapi-client';
import Swal from 'sweetalert2';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
})
export class Categories {
  toastr = inject(ToastrService);
  categoryService = inject(CategoryControllerService);

  categorys = signal<CategoryShowDto[]>([]);
  columnNames = ['name', 'action'];
  constructor() {
    this.loadcategorys();
  }

  loadcategorys() {
    this.categoryService.getAllCategories().subscribe((data) => {
      this.categorys.set(data);
    });
  }

  deleteCategory(category: CategoryShowDto) {
    if (!category.id) {
      this.toastr.error('Keine Kategorie-ID gefunden', 'Fehler');
      return;
    }
    Swal.fire({
      title: 'Bestätigung',
      icon: 'question',
      text: `Bist du sicher das du ${category.name} löschen willst?`,
      confirmButtonText: 'Löschen',
      confirmButtonColor: 'red',
      showConfirmButton: true,
      denyButtonText: 'Abbrechen',
      denyButtonColor: 'gray',
      showDenyButton: true,
    }).then((result) => {
      if (result.isConfirmed) {
        this.categoryService.deleteCategoryById(category.id).subscribe((data) => {
          this.toastr.success('Produkt gelöscht', 'Erfolg');
          this.loadcategorys();
          return;
        });
      }
    });
  }

  openDetail(category: CategoryShowDto) {
    Swal.fire({
      title: 'Produkt Details',
      html: ` Name: ${category.name}<br> ID: ${category.id}<br> `,
      icon: 'info',
    });
  }

  createCategory() {
    Swal.fire({
      title: 'Kategorie erstellen',
      icon: 'info',
      text: `Erstellen:`,
      html: '<input id="name" class="swal2-input" placeholder="Name">',
      confirmButtonText: 'Erstellen',
      confirmButtonColor: 'green',
      showConfirmButton: true,
      denyButtonText: 'Abbrechen',
      denyButtonColor: 'red',
      showDenyButton: true,
    }).then((result) => {
      if (result.isConfirmed) {
        const request = {
          active: true,
          name: (document.getElementById('name') as HTMLInputElement).value,
        };

        this.categoryService.createCategory(request).subscribe((data: CategoryCreateDto) => {
          this.toastr.success(`Produkt ${data.name} erstellt`, 'Erfolg');
        });
      }
    });
  }

  editCategory(category: CategoryShowDto) {
    if (!category.id) {
      this.toastr.error('Keine Kategorie-ID gefunden', 'Fehler');
      return;
    }

    this.categoryService.getCategoryById(category.id).subscribe((detail) => {
      Swal.fire({
        title: 'Kategorie bearbeiten',
        icon: 'info',
        html: `<input id="name" class="swal2-input" placeholder="Name" value="${detail.name}">`,
        confirmButtonText: 'Speichern',
        confirmButtonColor: 'green',
        showConfirmButton: true,
        denyButtonText: 'Abbrechen',
        denyButtonColor: 'red',
        showDenyButton: true,
      }).then((result) => {
        if (!result.isConfirmed) return;

        const categoryUpdateDto: CategoryUpdateDto = {
          name: (document.getElementById('name') as HTMLInputElement).value,
          active: true,
        };

        this.categoryService
          .updateCategoryById(category.id!, categoryUpdateDto)
          .subscribe((data: CategoryUpdateDto) => {
            this.toastr.success(`Produkt: ${data.name} aktualisiert`, 'Erfolg');
            this.loadcategorys();
          });
      });
    });
  }
}
