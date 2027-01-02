
import { Routes } from '@angular/router';

import { authGuard } from './guards/auth.guard';

import { LoginComponent } from './login/login.component';
import { PatientRegisterComponent } from './patient-register/patient-register.component';
import { DoctorRegisterComponent } from './doctor-register/doctor-register.component';

import { PatientDashboardComponent } from './patient-dashboard/patient-dashboard.component';
import { DoctorDashboardComponent } from './doctor-dashboard/doctor-dashboard.component';

import { DoctorListComponent } from './doctor-list/doctor-list.component';
import { ProfileComponent } from './profile/profile.component';

import { BookAppointmentComponent } from './book-appointment/book-appointment.component';
import { AppointmentManagementComponent } from './appointment-management/appointment-management.component';

import { ConsultationManagementComponent } from './consultation-management/consultation-management.component';
import { PrescriptionManagementComponent } from './prescription-management/prescription-management.component';

import { AppointmentHistoryComponent } from './appointment-history/appointment-history.component';

export const routes: Routes = [

  // Default route
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Public routes
  { path: 'login', component: LoginComponent },
  { path: 'patient/register', component: PatientRegisterComponent },
  { path: 'doctor/register', component: DoctorRegisterComponent },

  // Patient routes
  {
    path: 'patient/dashboard',
    component: PatientDashboardComponent,
    canActivate: [authGuard],
    data: { role: 'Patient' }
  },
  {
    path: 'patient/profile',
    component: ProfileComponent,
    canActivate: [authGuard],
    data: { role: 'Patient' }
  },

  // Doctor routes
  {
    path: 'doctor/dashboard',
    component: DoctorDashboardComponent,
    canActivate: [authGuard],
    data: { role: 'Doctor' }
  },
  {
    path: 'doctor/profile',
    component: ProfileComponent,
    canActivate: [authGuard],
    data: { role: 'Doctor' }
  },

  // Doctor list
  {
    path: 'doctors',
    component: DoctorListComponent,
    canActivate: [authGuard]
  },

  // Appointment routes
  {
    path: 'appointments/book/:doctorId',
    component: BookAppointmentComponent,
    canActivate: [authGuard],
    data: { role: 'Patient' }
  },
  {
    path: 'appointments',
    component: AppointmentManagementComponent,
    canActivate: [authGuard]
  },

  // Consultation management
  {
    path: 'consultations',
    component: ConsultationManagementComponent,
    canActivate: [authGuard]
  },

  // Prescription management
  {
    path: 'prescriptions',
    component: PrescriptionManagementComponent,
    canActivate: [authGuard]
  },

  {
  path: 'appointment-history',
  component: AppointmentHistoryComponent,
  canActivate: [authGuard]
},

  // Unknown route
  { path: '**', redirectTo: 'login' }

];
