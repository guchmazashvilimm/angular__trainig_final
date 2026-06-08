import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { ApiService } from '../../../shared/services/api.service';
import { filter } from 'rxjs/operators';

interface OperationItem {
  type: string;
  amount: number;
  date: string;
}

interface ClientCard {
  image: string;
  title: string;
  clientKey: string;
  amount: string;
  currency: string;
  plus: number;
  buttonText: string;
}

@Component({
  selector: 'app-operations',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './operations.html',
  styleUrls: ['./operations.scss']
})
export class Operations implements OnInit {

  selectedCard: ClientCard | null = null;
  operations: OperationItem[] = [];

  isTransferPage = false;

  constructor(
    private router: Router,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.loadSelectedClient();
    this.loadOperations();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateRouteState();
      });

    this.updateRouteState();
  }

  private updateRouteState(): void {
    this.isTransferPage =
      this.router.url.includes('/operations/pmd/pmd311');
  }

  private loadSelectedClient(): void {
    const storedClient = localStorage.getItem('selectedClient');

    if (!storedClient) return;

    try {
      const client = JSON.parse(storedClient);

      this.selectedCard = {
        image: '/assets/11.jpg',
        title: `${client.firstName || ''} ${client.lastName || ''}`.trim(),
        clientKey: client.clientKey
          ? `უნიკალური კოდი: ${client.clientKey}`
          : 'უნიკალური კოდი: N/A',
        amount: client.amount != null ? String(client.amount) : '',
        currency: 'GEL',
        plus: Number(client.plus ?? 0),
        buttonText: 'გასვლა'
      };

    } catch (error) {
      console.error('Client parse error:', error);
      this.selectedCard = null;
    }
  }

  private loadOperations(): void {
    this.apiService.getOperations().subscribe({
      next: (response: any) => {

        if (!response) {
          this.operations = [];
          return;
        }

        this.operations = Object.values(response).map((item: any) => ({
          type: item.type ?? item.description ?? '---',
          amount: Number(item.amount ?? item.value ?? 0),
          date: item.date ?? item.createdAt ?? '---'
        }));

      },
      error: (err: any) => {
        console.error('Operations load error:', err);
        this.operations = [];
      }
    });
  }

  navigateTo(tab: string): void {

    switch (tab) {

      case 'info':
        this.router.navigate(['/krn/krnicp']);
        break;

      case 'accounts':
        this.router.navigate(['/krn/krnicp/accounts']);
        break;

      case 'operations':
        this.router.navigate(['/krn/krnicp/operations']);
        break;
    }
  }

  onButtonClick(): void {
    this.router.navigate(['/krn/krnicp']);
  }

  goToTransfers(): void {
    this.router.navigate(['/krn/krnicp/operations/pmd/pmd311']);
  }
}