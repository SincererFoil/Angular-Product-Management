import { Component, inject, signal } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {
  ProductControllerService,
  ProductCreateDto,
  ProductDetailDto,
  ProductShowDto,
  ProductUpdateDto,
} from '../../../openapi-client';
import Swal from 'sweetalert2';
import { MatTableModule, } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-products',
  imports: [MatTableModule, MatIconModule, MatButtonModule],
  templateUrl: './products.html',
  styleUrl: './products.scss',

})
export class Products {
  toastr = inject(ToastrService);
  productService = inject(ProductControllerService);

  products = signal<ProductShowDto[]>([]);
  columnNames = ['name', 'sku', 'price', 'stock', 'action'];
  constructor() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAllProducts().subscribe((data) => {
      this.products.set(data);
    });
  }

  deleteProduct(product: ProductShowDto) {
    if (!product.id) {
      this.toastr.error('Keine Produkt-ID gefunden', 'Fehler');
      return;
    }
    Swal.fire({
      title: 'Bestätigung',
      icon: 'question',
      text: `Bist du sicher das du ${product.name} löschen willst?`,
      confirmButtonText: 'Löschen',
      confirmButtonColor: 'red',
      showConfirmButton: true,
      denyButtonText: 'Abbrechen',
      denyButtonColor: 'gray',
      showDenyButton: true,
    }).then((result) => {
      if (result.isConfirmed) {
        this.productService.deleteProductById(product.id).subscribe((data) => {
          this.toastr.success('Produkt gelöscht', 'Erfolg');
          this.loadProducts();
          return;
        });
      }
    });
  }

  openDetail(product: ProductShowDto) {
    Swal.fire({
      title: 'Produkt Details',
      html: `
        Name: ${product.name}<br> SKU: ${product.sku}<br>Preis: ${product.price} CHF<br>
        Lager: ${product.stock}<br>`,
      icon: 'info',
    });
  }

  createProduct() {
    Swal.fire({
      title: 'Produkt erstellen',
      icon: 'info',
      text: `Erstellen:`,
      html:
        '<input id="name" class="swal2-input" placeholder="Name">\n' +
        '<input id="description" class="swal2-input" placeholder="Beschreibung">\n' +
        '<input id="sku" class="swal2-input" placeholder="SKU">\n' +
        '<input id="price" type="number" class="swal2-input" placeholder="Preis">\n' +
        '<input id="categoryId" type="number" class="swal2-input" placeholder="Kategorie-Id">\n' +
        '<input id="stock" type="number" class="swal2-input" placeholder="Anzahl an Lager">\n' +
        '<input id="image" type="text" class="swal2-input" placeholder="Bild">',
      confirmButtonText: 'Erstellen',
      confirmButtonColor: 'green',
      showConfirmButton: true,
      denyButtonText: 'Abbrechen',
      denyButtonColor: 'red',
      showDenyButton: true,
    }).then((result) => {
      if (result.isConfirmed) {
        const request = {
          name: (document.getElementById('name') as HTMLInputElement).value,
          description: (document.getElementById('description') as HTMLInputElement).value,
          sku: (document.getElementById('sku') as HTMLInputElement).value,
          price: Number((document.getElementById('price') as HTMLInputElement).value),
          stock: Number((document.getElementById('stock') as HTMLInputElement).value),
          image: (document.getElementById('image') as HTMLInputElement).value,
          categoryId: Number((document.getElementById('categoryId') as HTMLInputElement).value),
          active: true,
        };

        this.productService.createProduct(request).subscribe((data: ProductCreateDto) => {
          this.toastr.success(`Produkt ${data.name} erstellt`, 'Erfolg');
          this.loadProducts();
        });
      }
    });
  }

  editProduct(product: ProductShowDto) {
    if (!product.id) {
      this.toastr.error('Keine Produkt-ID gefunden', 'Fehler');
      return;
    }

    this.productService.getProductById(product.id).subscribe((detail) => {
      Swal.fire({
        title: 'Produkt bearbeiten',
        icon: 'info',
        html: `<input id="name" class="swal2-input" placeholder="Name" value="${detail.name}"><input id="description" class="swal2-input" placeholder="Beschreibung" value="${detail.description}"><input id="sku" class="swal2-input" placeholder="SKU" value="${detail.sku}"><input id="price" type="number" class="swal2-input" placeholder="Preis" value="${detail.price}"><input id="categoryId" type="number" class="swal2-input" placeholder="Kategorie-ID" value="${detail.category?.id?? ''}"><input id="stock" type="number" class="swal2-input" placeholder="Lagerbestand" value="${detail.stock}"><input id="image" type="text" class="swal2-input" placeholder="Bild-URL" value="${detail.image}">`,
        confirmButtonText: 'Speichern',
        confirmButtonColor: 'green',
        showConfirmButton: true,
        denyButtonText: 'Abbrechen',
        denyButtonColor: 'red',
        showDenyButton: true,
      }).then((result) => {
        if (!result.isConfirmed) return;

        const productUpdateDto: ProductUpdateDto = {
          name: (document.getElementById('name') as HTMLInputElement).value,
          description: (document.getElementById('description') as HTMLInputElement).value,
          sku: (document.getElementById('sku') as HTMLInputElement).value,
          price: Number((document.getElementById('price') as HTMLInputElement).value),
          categoryId: Number((document.getElementById('categoryId') as HTMLInputElement).value),
          stock: Number((document.getElementById('stock') as HTMLInputElement).value),
          image: (document.getElementById('image') as HTMLInputElement).value,
          active: detail.active ?? true,
        };

        this.productService.updateProductById(product.id!, productUpdateDto).subscribe((data: ProductUpdateDto) => {
          this.toastr.success(`Produkt: ${data.name} aktualisiert`, 'Erfolg');
          this.loadProducts();
        });
      });
    });
  }
}
