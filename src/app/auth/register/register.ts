import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../shared/services/api.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.scss'],
})
export class Register {

  registerForm!: FormGroup;

  constructor(private fb: FormBuilder, private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(30)]],
      user: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(30)]],
      password: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(30)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(30)]]
    }, {
      validators: [this.passwordsMatchValidator]
    });
  }

  get name() {
    return this.registerForm.get('name');
  }
  get user() {
    return this.registerForm.get('user');
  }
  get password() {
    return this.registerForm.get('password');
  }
  get confirmPassword() {
    return this.registerForm.get('confirmPassword');
  }

  passwordsMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    return password && confirmPassword && password !== confirmPassword
      ? { passwordsMismatch: true }
      : null;
  }

  confirmPasswordMatch(): boolean {
    return this.password?.value === this.confirmPassword?.value;
  }

  register(): void {
    if (this.registerForm.invalid || !this.confirmPasswordMatch()) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const payload = {
      name: this.name?.value,
      user: this.user?.value,
      userName: this.user?.value,
      password: this.password?.value,
      createdAt: new Date().toISOString()
    };

    this.api.createUser(payload).subscribe({
      next: () => {
        this.router.navigate(['/bpm/bpm000']);
      },
      error: (error) => {
        console.error('Registration failed', error);
      }
    });
  }

}