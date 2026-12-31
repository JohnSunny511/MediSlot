import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../services/auth.service';
import { PatientService, PatientModel } from '../services/patient.service';
import { AppointmentService, AppointmentModel } from '../services/appointment.service';

@Component({
  selector: 'app-patient-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './patient-dashboard.component.html',
  styleUrl: './patient-dashboard.component.css'
})
export class PatientDashboardComponent implements OnInit {

  patientData: PatientModel | null = null;
  appointments: AppointmentModel[] = [];

  constructor(
    public rest: AuthService,
    private patientService: PatientService,
    private appointmentService: AppointmentService,
    private router: Router
  ) { }

  ngOnInit(): void {

    const id = this.rest.getRegId();

    this.patientService.getProfile(id).subscribe({
      next: (response) => {
        this.patientData = response;
      },
      error: (err) => {
        console.error('Error loading patient profile:', err);
      }
    });

    this.appointmentService.getPatientAppointments(id).subscribe({
      next: (response) => {
        this.appointments = response;
      },
      error: (err) => {
        console.error('Error loading appointments:', err);
      }
    });

  }

  logout(): void {
    this.rest.logout();
    this.router.navigate(['/login']);
  }

}
