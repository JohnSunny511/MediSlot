
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PrescriptionCreateDTO {
  consultation_id: number;
  patient_id: number;
  doctor_id: number;
  prescription_date: string;
  remarks: string;
}

export interface PrescriptionItemDTO {
  prescription_id: number;
  medicine_name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

export interface PrescriptionModel {
  prescription_id: number;
  consultation_id: number;
  patient_id: number;
  doctor_id: number;
  prescription_date: string;
  remarks: string;
  doctor_name?: string;
  medicine_name?: string;
  dosage?: string;
  frequency?: string;
  duration?: string;
  instructions?: string;
}

const apiUrl = 'http://localhost:5106/';

@Injectable({
  providedIn: 'root'
})
export class PrescriptionService {

  constructor(private http: HttpClient) { }

  createPrescription(data: PrescriptionCreateDTO): Observable<number> {
    return this.http.post<number>(
      apiUrl + 'Prescription/CreatePrescription',
      data
    );
  }

  addPrescriptionItem(data: PrescriptionItemDTO): Observable<string> {
    return this.http.post(
      apiUrl + 'Prescription/AddPrescriptionItem',
      data,
      { responseType: 'text' }
    );
  }

  getPatientPrescriptions(id: number): Observable<PrescriptionModel[]> {
    return this.http.get<PrescriptionModel[]>(
      apiUrl + 'Prescription/GetPatientPrescriptions/' + id
    );
  }

  getPrescriptionById(id: number): Observable<PrescriptionModel[]> {
    return this.http.get<PrescriptionModel[]>(
      apiUrl + 'Prescription/GetPrescriptionById/' + id
    );
  }

}
