import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../../shared/services/api.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-bpm001',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './bpm001.html',
  styleUrls: ['./bpm001.scss'],
})
export class Bpm001 {
  clientForm: FormGroup;
  showSuccessModal = false;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private router: Router
  ) {
    this.clientForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(30), Validators.pattern(/^[A-Za-zა-ჰ\s]+$/)]],
      lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(30), Validators.pattern(/^[A-Za-zა-ჰ\s]+$/)]],
      plus: [0]
    });
  }

  onSave(): void {
    if (!this.clientForm.valid) {
      return;
    }

    const payload = {
      firstName: this.clientForm.get('firstName')?.value,
      lastName: this.clientForm.get('lastName')?.value,
      plus: this.clientForm.get('plus')?.value
    };

    this.apiService.createClient(payload).subscribe({
  next: (response) => {
    this.showSuccessModal = true;
    this.clientForm.reset({
      firstName: '',
      lastName: '',
      plus: 0
    });
  },
  error: (error) => {
    console.error('Error creating client:', error);
  }
});
  }

  goBackToClients(): void {
    this.showSuccessModal = false;
    this.router.navigate(['/bpm/bpm000'], {
  replaceUrl: true
});
  }
}