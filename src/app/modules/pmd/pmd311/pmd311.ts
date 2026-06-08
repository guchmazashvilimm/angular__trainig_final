import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../shared/services/api.service';

@Component({
  selector: 'app-pmd311',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './pmd311.html',
  styleUrls: ['./pmd311.scss']
})
export class Pmd311 implements OnInit {

  transferForm!: FormGroup;
  accounts: any[] = [];
  submitted = false;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getAccounts();
  }

  initForm(): void {
    this.transferForm = this.fb.group({
      senderAccountKey: ['', Validators.required],
      receiverAccountKey: ['', Validators.required],
      amount: [null, [Validators.required, Validators.min(0.01)]]
    });
  }

  getAccounts(): void {
    this.apiService.getAccounts().subscribe({
      next: (res: any) => {
        this.accounts = res ? Object.keys(res).map(k => ({ key: k, ...res[k] })) : [];
      },
      error: () => this.accounts = []
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.transferForm.invalid || this.loading) return;

    this.loading = true;

    const data = {
      ...this.transferForm.value,
      amount: Number(this.transferForm.value.amount),
      type: 'TRANSFER',
      createdAt: new Date().toISOString()
    };

    this.apiService.postOperation(data).subscribe({
      next: () => {
        window.dispatchEvent(new Event('refreshAccounts'));
        this.router.navigate(['/krn/krnicp/accounts']);
        this.loading = false;
      },
      error: (err) => {
        console.error('Transfer error', err);
        this.loading = false;
      }
    });
  }
}