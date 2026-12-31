
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { AuthService } from '../services/auth.service';
import { PatientService, PatientModel } from '../services/patient.service';
import { DoctorService, DoctorModel } from '../services/doctor.service';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, RouterLink],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {

  patientData: PatientModel | null = null;
  doctorData: DoctorModel | null = null;

  role: string = '';

  constructor(
    public rest: AuthService,
    private patientService: PatientService,
    private doctorService: DoctorService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {

    const id = this.rest.getRegId();
    this.role = this.route.snapshot.data['role'];

    if (this.role === 'Patient') {

      this.patientService.getProfile(id).subscribe({
        next: (response) => {
          this.patientData = response;
        },
        error: (err) => {
          console.error('Error loading patient profile:', err);
        }
      });

    }
    else if (this.role === 'Doctor') {

      this.doctorService.getProfile(id).subscribe({
        next: (response) => {
          this.doctorData = response;
        },
        error: (err) => {
          console.error('Error loading doctor profile:', err);
        }
      });

    }

  }

  logout(): void {
    this.rest.logout();
    this.router.navigate(['/login']);
  }

}
