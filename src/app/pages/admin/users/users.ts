import { Component, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { ProductShowDto, UserControllerService } from '../../../openapi-client';
import { MatButtonModule } from '@angular/material/button'
import { UserShowDto } from '../../../openapi-client';
import Swal from 'sweetalert2';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-users',
  imports: [MatTableModule, MatIconModule, MatButtonModule],
  templateUrl: './users.html',
  styleUrl: './users.scss',
})
export class Users {
  allUsers = signal<UserShowDto[]>([]);
  columnNames: string[] = ['name', 'action'];
  userControllerService = inject(UserControllerService);
  toastr = inject(ToastrService)

  constructor() {
    this.loadData()
  }

  loadData() {
    this.userControllerService.getAllUsers().subscribe((data) => {
      this.allUsers.set(data);
    });
  }

  openDetail(user: UserShowDto) {
    console.log(user)
    let isAdmin = 'Nein';
    if(user.isAdmin) {
      isAdmin = 'Ja';
    }
    Swal.fire({
      title: 'Details',
      html: `<br>Name: ${user.firstName} - ${user.lastName}</br> <br>Email: ${user.email}</br>
             <br>Land: ${user.country}</br> <br>Postleitzahl: ${user.zip}</br> <br>Stadt: ${user.city}</br> <br>Admin: ${isAdmin}</br> `,

      icon: 'info',
      cancelButtonText: 'Zurück',
      showCancelButton: true,
    });
  }

  promoteUser(user: UserShowDto) {
    if (!user.id) {
      this.toastr.error("Keine User-Id gefunden", "Fehler")
      return;
    }
    if (user.isAdmin) {
      this.toastr.warning("Der User ist bereits Admin!");
      return;
    }
    this.userControllerService.promoteUser(user.id).subscribe(data => {
      this.toastr.success("User befördert", "Erfolg");
      this.loadData();
    });
  }

}
