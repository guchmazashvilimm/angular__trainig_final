import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../shared/services/api.service';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login {
 loginForm!: FormGroup;
 loginError: string | null = null;

constructor(private fb: FormBuilder, private router: Router, private api: ApiService) {}

ngOnInit(): void {
  this.loginForm = this.fb.group({
    user: ['',[Validators.required, Validators.minLength(2), Validators.maxLength(30)]],
    password: ['',[Validators.required, Validators.minLength(2), Validators.maxLength(30)]]
  });
}

 get user() {
    return this.loginForm.get('user');
  }
  get password() {
    return this.loginForm.get('password');
  }

  login(): void {
    this.loginError = null;

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const loginValue = this.user?.value?.toString().trim();
    const passwordValue = this.password?.value?.toString().trim();

    if (!loginValue || !passwordValue) {
      this.loginError = 'მომხმარებელი და პაროლი აუცილებელია';
      return;
    }

    this.api.loginUser(loginValue, passwordValue).subscribe({
      next: (match) => {
        if (match) {
          localStorage.setItem('currentUser', JSON.stringify({
            ...match,
            loginUsername: loginValue
          }));
          this.router.navigate(['/bpm/bpm000']);
        } else {
          this.loginError = 'მომხმარებელი ან პაროლი არასწორია';
        }
      },
      error: (error) => {
        console.error('Login API failed', error);
        this.loginError = 'ავტორიზაცია ვერ ხერხდება, კვლავ სცადეთ';
      }
    });
  }
}

