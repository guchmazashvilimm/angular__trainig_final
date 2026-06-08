import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  Router,
  ActivatedRoute,
  RouterOutlet,
  NavigationEnd
} from '@angular/router';

import { filter } from 'rxjs/operators';
import { ApiService } from '../../../shared/services/api.service';

interface AccountItem {
  id: string;
  owner: string;
  account: string;
  balance: number;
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
  selector: 'app-accounts',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterOutlet
  ],
  templateUrl: './accounts.html',
  styleUrls: ['./accounts.scss']
})
export class Accounts implements OnInit {

  selectedCard: ClientCard | null = null;
  filteredAccounts: AccountItem[] = [];

  activeTab = 'accounts';

  clientName = '';

  showSuccessModal = false;

  newAccount = '';
  newBalance: number | null = null;

  isCreatePage = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.router.events
  .pipe(filter(event => event instanceof NavigationEnd))
  .subscribe((event: any) => {

    this.isCreatePage =
      event.urlAfterRedirects.includes('/accounts/create');

    if (event.urlAfterRedirects === '/krn/krnicp/accounts') {
      this.loadAccounts();
    }

    this.cdr.detectChanges();
  });

    const storedClient = localStorage.getItem('selectedClient');

    if (storedClient) {
      const client = JSON.parse(storedClient);

      this.clientName =
        `${client.firstName || ''} ${client.lastName || ''}`.trim();

      this.selectedCard = {
        image: '/assets/11.jpg',
        title: this.clientName,
        clientKey: `უნიკალური კოდი: ${client.clientKey || 'N/A'}`,
        amount: String(client.amount || 0),
        currency: 'GEL',
        plus: Number(client.plus || 0),
        buttonText: 'გასვლა'
      };
    }

    this.loadAccounts();
  }

  loadAccounts(): void {
    this.apiService.getAccounts().subscribe({
      next: (response: any) => {

        const accounts: AccountItem[] =
          Object.entries(response || {}).map(([id, item]: any) => ({
            id,
            owner: item.owner || '',
            account: item.account || '',
            balance: Number(item.balance || 0)
        }));

        this.filteredAccounts = accounts.filter(
          acc =>
            acc.owner.trim().toLowerCase() ===
            this.clientName.trim().toLowerCase()
        );

        this.cdr.detectChanges();
      },
      error: err => console.error(err)
    });
  }

  addAccount(): void {
    this.router.navigate(['/krn/krnicp/accounts/create']);
  }

removeAccount(index: number): void {
  const account = this.filteredAccounts[index];

  this.apiService.deleteAccount(account.id).subscribe({
    next: () => {
      this.filteredAccounts.splice(index, 1);
      this.filteredAccounts = [...this.filteredAccounts];
      this.cdr.detectChanges();
    },
    error: err => console.error(err)
  });
}

  navigateTo(tab: string): void {
    this.activeTab = tab;

    if (tab === 'info') {
      this.router.navigate(['/krn/krnicp']);
    }

    if (tab === 'subordinates') {
      this.router.navigate(['/krn/operations']);
    }
  }

  onButtonClick(): void {
    this.router.navigate(['/krn/krnicp']);
  }
}