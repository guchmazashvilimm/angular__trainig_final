import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../shared/services';
import { ClientHeader } from "../../../shell/client-header/client-header";
import { Client } from './bpm000-model';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-bpm000',
  standalone: true,
  imports: [CommonModule, ClientHeader, RouterLink],
  templateUrl: './bpm000.html',
  styleUrls: ['./bpm000.scss']
})
export class Bpm000 {
  clients: Client[] = [];
  allClients: Client[] = [];

  constructor(private apiService: ApiService, private router: Router) {}

    ngOnInit() {
    this.reloadClients();
  }

  reloadClients() {
    this.apiService.getClients().subscribe(clients => {
      this.allClients = clients;
      this.clients = clients;
    });
  }
  onSearch(filters: any): void {
    const fName = filters.firstName?.trim().toLowerCase();
    const lName = filters.lastName?.trim().toLowerCase();
    const key = filters.clientKey?.trim().toLowerCase();

    const isEmpty = !fName && !lName && !key;

    if (isEmpty) {
      this.clients = this.allClients;
      return;
    }

    this.clients = this.allClients.filter(c =>
      (!fName || c.firstName?.toLowerCase().includes(fName)) &&
      (!lName || c.lastName?.toLowerCase().includes(lName)) &&
      (!key || c.clientKey?.toLowerCase().includes(key))
    );
  }

  onRowClick(client: Client): void {
    localStorage.setItem('selectedClient', JSON.stringify(client));
    this.router.navigateByUrl('/krn/krnicp');
  }
}








