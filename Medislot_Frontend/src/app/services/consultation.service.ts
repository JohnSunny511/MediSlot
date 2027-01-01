
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AddConsultationDTO {
  appointment_id: number;
  patient_id: number;
  doctor_id: number;
  symptoms: string;
  diagnosis: string;
  doctor_notes: string;
  consultation_date: string;
}

export interface ConsultationModel {
  consultation_id: number;
  appointment_id: number;
  patient_id: number;
  doctor_id: number;
  doctor_name?: string;
  specialization?: string;
  patient_name?: string;
  symptoms: string;
  diagnosis: string;
  doctor_notes: string;
  consultation_date: string;
}

const apiUrl = 'http://localhost:5106/';

@Injectable({
  providedIn: 'root'
})
export class ConsultationService {

  constructor(private http: HttpClient) { }

  addConsultation(data: AddConsultationDTO): Observable<string> {
    return this.http.post(
      apiUrl + 'Consultation/AddConsultation',
      data,
      { responseType: 'text' }
    );
  }

  getPatientConsultations(id: number): Observable<ConsultationModel[]> {
    return this.http.get<ConsultationModel[]>(
      apiUrl + 'Consultation/GetPatientConsultations/' + id
    );
  }

  getDoctorConsultations(id: number): Observable<ConsultationModel[]> {
    return this.http.get<ConsultationModel[]>(
      apiUrl + 'Consultation/GetDoctorConsultations/' + id
    );
  }

}
