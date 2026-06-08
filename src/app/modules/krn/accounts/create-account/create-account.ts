import { Component, OnInit } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../../../shared/services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-account',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './create-account.html',
  styleUrls: ['./create-account.scss']
})
export class CreateAccount implements OnInit {

  accountForm: FormGroup;
  selectedClient: any;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private router: Router
  ) {
    this.accountForm = this.fb.group({
      account: ['', Validators.required],
      balance: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    const stored = localStorage.getItem('selectedClient');

    if (stored) {
      this.selectedClient = JSON.parse(stored);
    }
  }

  onSave(): void {

    if (this.accountForm.invalid) {
      return;
    }

    if (!this.selectedClient) {
      console.error('No selected client found');
      return;
    }

    const payload = {
      owner: `${this.selectedClient.firstName || ''} ${this.selectedClient.lastName || ''}`.trim(),
      account: this.accountForm.value.account,
      balance: Number(this.accountForm.value.balance)
    };

    this.apiService.createAccount(payload).subscribe({
      next: () => {
  this.router.navigate(['/krn/krnicp/accounts'], {
    state: { refresh: true }
  });
},
      error: (err) => {
        console.error('ERROR:', err);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/krn/accounts']);
  }
}