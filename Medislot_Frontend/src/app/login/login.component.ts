
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginData = {
    username: '',
    password: ''
  };

  loginResponse: string = '';

  constructor(
    public rest: AuthService,
    private router: Router
  ) { }

  login(): void {

    this.rest.login(this.loginData).subscribe({
      next: (response) => {

        this.rest.storeLoginData(response);

        this.loginResponse = 'Login successful';

        if (response.role.toLowerCase() === 'patient') {
          this.router.navigate(['/patient/dashboard']);
        }
        else if (response.role.toLowerCase() === 'doctor') {
          this.router.navigate(['/doctor/dashboard']);
        }
        else {
          this.rest.logout();
          this.loginResponse = 'Invalid user role';
        }

      },
      error: (err) => {
        console.error(err);
        this.loginResponse = err.error?.message || 'Invalid username or password';
      }
    });

  }

}
