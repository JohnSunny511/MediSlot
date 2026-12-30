import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LoginDTO {
  username: string;
  password: string;
}

export interface LoginModel {
  reg_id: number;
  username: string;
  role: string;
}

export interface TokenResponseDTO {
  token: string;
  reg_id: number;
  role: string;
}

export interface PatientRegisterDTO {
  username: string;
  password: string;
  patient_name: string;
  dob: string;
  gender: string;
  phone: string;
  email: string;
  address: string;
}

export interface DoctorRegisterDTO {
  username: string;
  password: string;
  doctor_name: string;
  specialization: string;
  qualification: string;
  experience_years: number;
  consultation_fee: number;
  phone: string;
  email: string;
}

const apiUrl = 'http://localhost:5106/';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }

  patientRegister(data: PatientRegisterDTO): Observable<any> {
    return this.http.post(apiUrl + 'Auth/PatientRegister', data);
  }

  doctorRegister(data: DoctorRegisterDTO): Observable<any> {
    return this.http.post(apiUrl + 'Auth/DoctorRegister', data);
  }

  login(credentials: LoginDTO): Observable<TokenResponseDTO> {
    return this.http.post<TokenResponseDTO>(
      apiUrl + 'Auth/Login', credentials
    );
  }


    
  // Store login information in browser local storage
  storeLoginData(response: TokenResponseDTO): void {
    localStorage.setItem('token', response.token);
    localStorage.setItem('reg_id', response.reg_id.toString());
    localStorage.setItem('role', response.role);
  }

  // Get stored JWT token
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Get logged-in user ID
  getRegId(): number {
    return Number(localStorage.getItem('reg_id'));
  }

  // Get logged-in user role
  getRole(): string | null {
    return localStorage.getItem('role');
  }

  // Check whether the user is logged in
  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  // Remove login information during logout
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('reg_id');
    localStorage.removeItem('role');
  }

}
