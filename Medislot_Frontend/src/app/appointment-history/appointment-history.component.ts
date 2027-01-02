import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AuthService } from '../services/auth.service';
import { AppointmentService, AppointmentModel } from '../services/appointment.service';

@Component({
  selector: 'app-appointment-history',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './appointment-history.component.html',
  styleUrl: './appointment-history.component.css'
})
export class AppointmentHistoryComponent implements OnInit {

  role = '';
  userId = 0;

  appointments: AppointmentModel[] = [];

  selectedSort = 'newest';

  errorMessage = '';

  constructor(
    private authService: AuthService,
    private appointmentService: AppointmentService
  ) { }

  ngOnInit(): void {

    this.role = this.authService.getRole() || '';
    this.userId = Number(this.authService.getRegId());

    this.getAppointments();

  }

  get historyAppointments(): AppointmentModel[] {

    const history = this.appointments.filter(
      appointment => appointment.status?.toLowerCase() !== 'pending'
    );

    return [...history].sort((a, b) => {

      const dateA = new Date(a.appointment_date).getTime();
      const dateB = new Date(b.appointment_date).getTime();

      return this.selectedSort === 'oldest'
        ? dateA - dateB
        : dateB - dateA;

    });

  }

  getAppointments(): void {

    this.errorMessage = '';

    if (this.role.toLowerCase() === 'patient') {

      this.appointmentService.getPatientAppointments(this.userId).subscribe({
        next: (response) => {
          this.appointments = response;
        },
        error: (err) => {
          console.error('Error loading appointment history:', err);
          this.errorMessage = 'Unable to load your appointment history.';
        }
      });

    }
    else if (this.role.toLowerCase() === 'doctor') {

      this.appointmentService.getDoctorAppointments(this.userId).subscribe({
        next: (response) => {
          this.appointments = response;
        },
        error: (err) => {
          console.error('Error loading appointment history:', err);
          this.errorMessage = 'Unable to load appointment history.';
        }
      });

    }

  }

}