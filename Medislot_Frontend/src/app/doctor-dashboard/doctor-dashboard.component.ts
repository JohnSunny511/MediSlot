import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../services/auth.service';
import { DoctorService, DoctorModel } from '../services/doctor.service';
import { AppointmentService, AppointmentModel } from '../services/appointment.service';

@Component({
  selector: 'app-doctor-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './doctor-dashboard.component.html',
  styleUrl: './doctor-dashboard.component.css'
})
export class DoctorDashboardComponent implements OnInit {

  doctorData: DoctorModel | null = null;
  appointments: AppointmentModel[] = [];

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

    this.appointmentService.getDoctorAppointments(id).subscribe({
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
