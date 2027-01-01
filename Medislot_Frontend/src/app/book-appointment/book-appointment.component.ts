import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { DoctorService, DoctorModel } from '../services/doctor.service';
import { AppointmentService, BookAppointmentDTO } from '../services/appointment.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-book-appointment',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './book-appointment.component.html',
  styleUrl: './book-appointment.component.css'
})
export class BookAppointmentComponent implements OnInit {

  doctorId: number = 0;
  patientId: number = 0;

  doctorData: DoctorModel | null = null;

  appointment_date: string = '';
  appointment_time: string = '';
  reason: string = '';

  message: string = '';
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private doctorService: DoctorService,
    private appointmentService: AppointmentService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('doctorId');

    if (id === null) {
      this.errorMessage = 'Doctor ID is missing.';
      return;
    }

    this.doctorId = Number(id);
    this.patientId = Number(this.authService.getRegId());

    if (!Number.isInteger(this.doctorId) || this.doctorId <= 0) {
      this.errorMessage = 'Invalid doctor ID.';
      return;
    }

    this.getDoctorDetails();

  }

  getDoctorDetails(): void {

    this.doctorService.getDoctorById(this.doctorId).subscribe({
      next: (response) => {
        this.doctorData = response;
      },
      error: (err) => {
        console.error('Error loading doctor details:', err);
        this.errorMessage = 'Unable to load doctor details.';
      }
    });

  }

bookAppointment(): void {

  this.message = '';
  this.errorMessage = '';

  if (!this.appointment_date || !this.appointment_time || !this.reason.trim()) {
    this.errorMessage = 'Please fill in all appointment details.';
    return;
  }

  const appointmentData: BookAppointmentDTO = {
    patient_id: this.patientId,
    doctor_id: this.doctorId,
    appointment_date: this.appointment_date,
    appointment_time: this.appointment_time.length === 5
      ? this.appointment_time + ':00'
      : this.appointment_time,
    reason: this.reason
  };

  console.log('Appointment request:', appointmentData);

  this.appointmentService.bookAppointment(appointmentData).subscribe({
    next: (response) => {

      this.message = response || 'Appointment booked successfully.';

      this.appointment_date = '';
      this.appointment_time = '';
      this.reason = '';

    },
    error: (err) => {

      console.error('Error booking appointment:', err);

      this.errorMessage =
        err.error?.message || 'Unable to book appointment. Please try again.';

    }
  });

}

  goToAppointments(): void {
    this.router.navigate(['/appointments']);
  }

}