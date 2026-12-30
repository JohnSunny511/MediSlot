
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-patient-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './patient-register.component.html',
  styleUrl: './patient-register.component.css'
})
export class PatientRegisterComponent {

  patientData = {
    username: '',
    password: '',
    patient_name: '',
    dob: '',
    gender: '',
    phone: '',
    email: '',
    address: ''
  };

  regResponse: string = '';

  constructor(
    public rest: AuthService,
    private router: Router
  ) { }

  registerPatient(): void {

    this.rest.patientRegister(this.patientData).subscribe({
      next: (response) => {

        this.regResponse = response?.message || 'Patient registration successful';

        this.patientData = {
          username: '',
          password: '',
          patient_name: '',
          dob: '',
          gender: '',
          phone: '',
          email: '',
          address: ''
        };

      },
      error: (err) => {
        console.error(err);
        this.regResponse = err.error?.message || 'Patient registration failed';
      }
    });

  }

}
