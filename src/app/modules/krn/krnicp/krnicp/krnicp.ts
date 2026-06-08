import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterModule } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-krnicp',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './krnicp.html',
  styleUrls: ['./krnicp.scss'],
})
export class Krnicp implements OnInit {

  selectedCard: any = null;
  activeTab: string = 'home';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadSelectedClient();
    this.syncActiveTab();
  }

  navigateTo(tab: string): void {

    this.activeTab = tab;

    if (tab === 'home') {
      this.router.navigate(['/krn/krnicp']);
    }

    if (tab === 'accounts') {
      this.router.navigate(['/krn/krnicp/accounts']);
    }

    if (tab === 'operations') {
      this.router.navigate(['/krn/krnicp/operations']);
    }
  }

  private syncActiveTab(): void {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => {

        const url = this.router.url;

        if (url.includes('/accounts')) {
          this.activeTab = 'accounts';
        } else if (url.includes('/operations')) {
          this.activeTab = 'operations';
        } else {
          this.activeTab = 'home';
        }
      });
  }

  private loadSelectedClient(): void {
    const storedClient = localStorage.getItem('selectedClient');
    if (!storedClient) return;

    try {
      const client = JSON.parse(storedClient);

      this.selectedCard = {
        image: client.image || '/assets/11.jpg',
        title: `${client.firstName || ''} ${client.lastName || ''}`.trim(),
        clientKey: client.clientKey || '',
        amount: client.amount || 0,
        currency: client.currency || 'GEL',
        plus: client.plus || 0,
        buttonText: 'გასვლა',
      };

    } catch (e) {
      console.error('Invalid selectedClient', e);
      this.selectedCard = null;
    }
  }

  onButtonClick(): void {
    this.activeTab = 'home';
    this.router.navigate(['/bpm/bpm000']);
  }
}