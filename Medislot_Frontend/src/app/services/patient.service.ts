import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PatientModel {
  patient_id: number;
  patient_name: string;
  dob: string;
  gender: string;
  phone: string;
  email: string;
  address: string;
}

const apiUrl = 'http://localhost:5106/';

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  constructor(private http: HttpClient) { }

  getProfile(id: number): Observable<PatientModel> {
    return this.http.get<PatientModel>(
      apiUrl + 'Patient/GetProfile/' + id
    );
  }

  getAllPatients(): Observable<PatientModel[]> {
    return this.http.get<PatientModel[]>(
      apiUrl + 'Patient/GetAllPatients'
    );
  }

}
