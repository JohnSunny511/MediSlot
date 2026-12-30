
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-doctor-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './doctor-register.component.html',
  styleUrl: './doctor-register.component.css'
})
export class DoctorRegisterComponent {

  doctorData = {
    username: '',
    password: '',
    doctor_name: '',
    specialization: '',
    qualification: '',
    experience_years: 0,
    consultation_fee: 0,
    phone: '',
    email: ''
  };

  regResponse: string = '';

  constructor(
    public rest: AuthService,
    private router: Router
  ) { }

  registerDoctor(): void {

    this.rest.doctorRegister(this.doctorData).subscribe({
      next: (response) => {

        this.regResponse = response?.message || 'Doctor registration successful';

        this.doctorData = {
          username: '',
          password: '',
          doctor_name: '',
          specialization: '',
          qualification: '',
          experience_years: 0,
          consultation_fee: 0,
          phone: '',
          email: ''
        };

      },
      error: (err) => {
        console.error(err);
        this.regResponse = err.error?.message || 'Doctor registration failed';
      }
    });

  }

}
