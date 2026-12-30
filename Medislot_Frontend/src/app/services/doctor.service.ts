import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DoctorModel {
  doctor_id: number;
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
export class DoctorService {

  constructor(private http: HttpClient) { }

  getProfile(id: number): Observable<DoctorModel> {
    return this.http.get<DoctorModel>(
      apiUrl + 'Doctor/GetProfile/' + id
    );
  }

  getAllDoctors(): Observable<DoctorModel[]> {
    return this.http.get<DoctorModel[]>(
      apiUrl + 'Doctor/GetAllDoctors'
    );
  }

  getDoctorById(id: number): Observable<DoctorModel> {
    return this.http.get<DoctorModel>(
      apiUrl + 'Doctor/GetDoctorById/' + id
    );
  }

  searchDoctors(specialization: string): Observable<DoctorModel[]> {
    return this.http.get<DoctorModel[]>(
      apiUrl + 'Doctor/SearchDoctors/' + encodeURIComponent(specialization)
    );
  }

}
