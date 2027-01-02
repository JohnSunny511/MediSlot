import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../services/auth.service';
import { DoctorService, DoctorModel } from '../services/doctor.service';
import { AppointmentService, AppointmentModel } from '../services/appointment.service';

@Component({
  selector: 'app-doctor-dashboard',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './doctor-dashboard.component.html',
  styleUrl: './doctor-dashboard.component.css'
})
export class DoctorDashboardComponent implements OnInit {

  doctorData: DoctorModel | null = null;
  appointments: AppointmentModel[] = [];

  selectedSort = 'newest';

  constructor(
    public rest: AuthService,
    private doctorService: DoctorService,
    private appointmentService: AppointmentService,
    private router: Router
  ) { }

  ngOnInit(): void {

    const id = this.rest.getRegId();

    this.doctorService.getProfile(id).subscribe({
      next: (response) => {
        this.doctorData = response;
      },
      error: (err) => {
        console.error('Error loading doctor profile:', err);
      }
    });

    this.getAppointments();

  }

  getAppointments(): void {

    const id = this.rest.getRegId();

    this.appointmentService.getDoctorAppointments(id).subscribe({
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