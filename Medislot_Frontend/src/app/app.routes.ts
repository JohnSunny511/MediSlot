
import { Routes } from '@angular/router';

import { LoginComponent } from './login/login.component';
import { PatientRegisterComponent } from './patient-register/patient-register.component';
import { DoctorRegisterComponent } from './doctor-register/doctor-register.component';

import { PatientDashboardComponent } from './patient-dashboard/patient-dashboard.component';
import { DoctorDashboardComponent } from './doctor-dashboard/doctor-dashboard.component';
import { DoctorListComponent } from './doctor-list/doctor-list.component';
import { ProfileComponent } from './profile/profile.component';

import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // Public routes

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'register/patient',
    component: PatientRegisterComponent
  },

  {
    path: 'register/doctor',
    component: DoctorRegisterComponent
  },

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

  // Common authenticated route

  {
    path: 'doctors',
    component: DoctorListComponent,
    canActivate: [authGuard]
  }

];
