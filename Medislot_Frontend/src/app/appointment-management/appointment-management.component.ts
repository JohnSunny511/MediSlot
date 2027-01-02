import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  AppointmentService,
  AppointmentModel,
  UpdateAppointmentStatusDTO
} from '../services/appointment.service';

import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-appointment-management',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './appointment-management.component.html',
  styleUrl: './appointment-management.component.css'
})
export class AppointmentManagementComponent implements OnInit {

  appointments: AppointmentModel[] = [];

  selectedAppointment: AppointmentModel | null = null;

  role = '';
  regId = 0;

  newStatus = '';
  selectedSort = 'newest';

  message = '';
  errorMessage = '';

  constructor(
    private appointmentService: AppointmentService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {

    this.role = this.authService.getRole() || '';
    this.regId = Number(this.authService.getRegId());

    this.getAppointments();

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

  getAppointments(): void {

    this.message = '';
    this.errorMessage = '';

    if (this.role.toLowerCase() === 'patient') {

      this.appointmentService.getPatientAppointments(this.regId).subscribe({
        next: (response) => {
          this.appointments = response;
        },
        error: (err) => {
          console.error('Error loading patient appointments:', err);
          this.errorMessage = 'Unable to load your appointments.';
        }
      });

    }
    else if (this.role.toLowerCase() === 'doctor') {

      this.appointmentService.getDoctorAppointments(this.regId).subscribe({
        next: (response) => {
          this.appointments = response;
        },
        error: (err) => {
          console.error('Error loading doctor appointments:', err);
          this.errorMessage = 'Unable to load patient appointments.';
        }
      });

    }

  }

  viewAppointment(id: number): void {

    this.message = '';
    this.errorMessage = '';

    this.appointmentService.getAppointmentById(id).subscribe({
      next: (response) => {
        this.selectedAppointment = response;
        this.newStatus = response.status || '';
      },
      error: (err) => {
        console.error('Error loading appointment details:', err);
        this.errorMessage = 'Unable to load appointment details.';
      }
    });

  }

  updateAppointmentStatus(): void {

    if (!this.selectedAppointment) {
      this.errorMessage = 'Please select an appointment first.';
      return;
    }

    if (!this.newStatus.trim()) {
      this.errorMessage = 'Please select an appointment status.';
      return;
    }

    const statusData: UpdateAppointmentStatusDTO = {
      appointment_id: this.selectedAppointment.appointment_id,
      status: this.newStatus.trim()
    };

    this.appointmentService.updateAppointmentStatus(statusData).subscribe({
      next: (response) => {

        this.message = response || 'Appointment status updated successfully.';
        this.errorMessage = '';

        this.selectedAppointment = null;
        this.newStatus = '';

        this.getAppointments();

      },
      error: (err) => {

        console.error('Error updating appointment status:', err);

        this.errorMessage = 'Unable to update appointment status.';
        this.message = '';

      }
    });

  }

  closeDetails(): void {
    this.selectedAppointment = null;
    this.newStatus = '';
  }

}