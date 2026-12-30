
import { Routes } from '@angular/router';

import { LoginComponent } from './login/login.component';
import { PatientRegisterComponent } from './patient-register/patient-register.component';
import { DoctorRegisterComponent } from './doctor-register/doctor-register.component';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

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
  }

];
