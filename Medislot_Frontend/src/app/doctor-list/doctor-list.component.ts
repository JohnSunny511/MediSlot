import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { DoctorService, DoctorModel } from '../services/doctor.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-doctor-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './doctor-list.component.html',
  styleUrl: './doctor-list.component.css'
})
export class DoctorListComponent implements OnInit {

  doctors: DoctorModel[] = [];
  specialization: string = '';
  selectedDoctor: DoctorModel | null = null;
  role: string = '';

  constructor(
    public rest: DoctorService,
    public auth: AuthService
  ) {
    this.role = this.auth.getRole() || '';
  }

  ngOnInit(): void {
    this.getAllDoctors();
  }

  getAllDoctors(): void {

    this.rest.getAllDoctors().subscribe({
      next: (response) => {
        this.doctors = response;
      },
      error: (err) => {
        console.error('Error loading doctors:', err);
      }
    });

  }

  searchDoctors(): void {

    if (this.specialization.trim() === '') {
      this.getAllDoctors();
      return;
    }

    this.rest.searchDoctors(this.specialization).subscribe({
      next: (response) => {
        this.doctors = response;
        this.selectedDoctor = null;
      },
      error: (err) => {
        console.error('Error searching doctors:', err);
      }
    });

  }

  viewDoctor(doctor: DoctorModel): void {
    this.selectedDoctor = doctor;
  }

}