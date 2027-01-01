import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BookAppointmentDTO {
  patient_id: number;
  doctor_id: number;
  appointment_date: string;
  appointment_time: string;
  reason: string;
}

export interface UpdateAppointmentStatusDTO {
  appointment_id: number;
  status: string;
}

export interface AppointmentModel {
  appointment_id: number;
  patient_id: number;
  doctor_id: number;
  appointment_date: string;
  appointment_time: string;
  reason: string;
  status: string;
  doctor_name?: string;
  specialization?: string;
  patient_name?: string;
}

const apiUrl = 'http://localhost:5106/';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  constructor(private http: HttpClient) { }

 bookAppointment(data: BookAppointmentDTO): Observable<string> {
  return this.http.post(
    apiUrl + 'Appointment/BookAppointment',
    data,
    { responseType: 'text' }
  );
}

  getPatientAppointments(id: number): Observable<AppointmentModel[]> {
    return this.http.get<AppointmentModel[]>(
      apiUrl + 'Appointment/GetPatientAppointments/' + id
    );
  }

  getDoctorAppointments(id: number): Observable<AppointmentModel[]> {
    return this.http.get<AppointmentModel[]>(
      apiUrl + 'Appointment/GetDoctorAppointments/' + id
    );
  }

  getAppointmentById(id: number): Observable<AppointmentModel> {
    return this.http.get<AppointmentModel>(
      apiUrl + 'Appointment/GetAppointmentById/' + id
    );
  }

updateAppointmentStatus(data: UpdateAppointmentStatusDTO): Observable<string> {
  return this.http.put(
    apiUrl + 'Appointment/UpdateAppointmentStatus',
    data,
    { responseType: 'text' }
  );
}

}
