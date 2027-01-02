
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AuthService } from '../services/auth.service';
import { AppointmentService, AppointmentModel } from '../services/appointment.service';
import { ConsultationService, AddConsultationDTO, ConsultationModel } from '../services/consultation.service';

@Component({
  selector: 'app-consultation-management',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './consultation-management.component.html',
  styleUrl: './consultation-management.component.css'
})
export class ConsultationManagementComponent implements OnInit {

  role = '';
  userId = 0;

  appointments: AppointmentModel[] = [];
  consultations: ConsultationModel[] = [];

  appointmentId = 0;

  symptoms = '';
  diagnosis = '';
  doctor_notes = '';
  consultation_date = new Date().toISOString().split('T')[0];

  selectedSort = 'newest';

  message = '';
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private appointmentService: AppointmentService,
    private consultationService: ConsultationService
  ) { }

  ngOnInit(): void {

    this.role = this.authService.getRole() || '';
    this.userId = Number(this.authService.getRegId());

    if (this.role.toLowerCase() === 'doctor') {
      this.getAppointments();
      this.getConsultations();
    }
    else if (this.role.toLowerCase() === 'patient') {
      this.getConsultations();
    }

  }

  get sortedConsultations(): ConsultationModel[] {

    return [...this.consultations].sort((a, b) => {

      const dateA = new Date(a.consultation_date).getTime();
      const dateB = new Date(b.consultation_date).getTime();

      return this.selectedSort === 'oldest'
        ? dateA - dateB
        : dateB - dateA;

    });

  }

  getAppointments(): void {

    this.appointmentService.getDoctorAppointments(this.userId).subscribe({
      next: (response) => {
        this.appointments = response;
      },
      error: (err) => {
        console.error('Error loading appointments:', err);
        this.errorMessage = 'Unable to load appointments. Please try again.';
      }
    });

  }

  getConsultations(): void {

    if (this.role.toLowerCase() === 'doctor') {

      this.consultationService.getDoctorConsultations(this.userId).subscribe({
        next: (response) => {
          this.consultations = response;
          this.errorMessage = '';
        },
        error: (err) => {
          console.error('Error loading consultations:', err);
          this.errorMessage = 'Unable to load consultations. Please try again.';
        }
      });

    }
    else {

      this.consultationService.getPatientConsultations(this.userId).subscribe({
        next: (response) => {
          this.consultations = response;
          this.errorMessage = '';
        },
        error: (err) => {
          console.error('Error loading consultations:', err);
          this.errorMessage = 'Unable to load consultations. Please try again.';
        }
      });

    }

  }

  addConsultation(): void {

    this.message = '';
    this.errorMessage = '';

    const selectedAppointment = this.appointments.find(
      appointment => appointment.appointment_id === Number(this.appointmentId)
    );

    if (!selectedAppointment) {
      this.errorMessage = 'Please select an appointment.';
      return;
    }

    const consultationData: AddConsultationDTO = {
      appointment_id: selectedAppointment.appointment_id,
      patient_id: selectedAppointment.patient_id,
      doctor_id: selectedAppointment.doctor_id,
      symptoms: this.symptoms,
      diagnosis: this.diagnosis,
      doctor_notes: this.doctor_notes,
      consultation_date: this.consultation_date
    };

    this.consultationService.addConsultation(consultationData).subscribe({
      next: (response) => {

        this.message = response || 'Consultation added successfully.';
        this.errorMessage = '';

        this.appointmentId = 0;
        this.symptoms = '';
        this.diagnosis = '';
        this.doctor_notes = '';

        this.getConsultations();

      },
      error: (err) => {

        console.error('Error adding consultation:', err);

        this.errorMessage = 'Unable to add consultation. Please try again.';
        this.message = '';

      }
    });

  }

}
