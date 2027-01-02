import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../services/auth.service';
import { PatientService, PatientModel } from '../services/patient.service';
import { AppointmentService, AppointmentModel } from '../services/appointment.service';

@Component({
  selector: 'app-patient-dashboard',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './patient-dashboard.component.html',
  styleUrl: './patient-dashboard.component.css'
})
export class PatientDashboardComponent implements OnInit {

  patientData: PatientModel | null = null;
  appointments: AppointmentModel[] = [];

  selectedSort = 'newest';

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

    this.getAppointments();

  }

  getAppointments(): void {

    const id = this.rest.getRegId();

    this.appointmentService.getPatientAppointments(id).subscribe({
      next: (response) => {
        this.appointments = response;
      },
      error: (err) => {
        console.error('Error loading appointments:', err);
      }
    });

  }

  get pendingAppointments(): AppointmentModel[] {

    const pending = this.appointments.filter(
      appointment => appointment.status?.toLowerCase() === 'pending'
    );

    return [...pending].sort((a, b) => {

      const dateA = new Date(a.appointment_date).getTime();
      const dateB = new Date(b.appointment_date).getTime();

      return this.selectedSort === 'oldest'
        ? dateA - dateB
        : dateB - dateA;

    });

  }

  logout(): void {
    this.rest.logout();
    this.router.navigate(['/login']);
  }

}