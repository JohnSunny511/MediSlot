
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AuthService } from '../services/auth.service';
import { ConsultationService, ConsultationModel } from '../services/consultation.service';

import {
  PrescriptionService,
  PrescriptionCreateDTO,
  PrescriptionItemDTO,
  PrescriptionModel
} from '../services/prescription.service';

@Component({
  selector: 'app-prescription-management',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './prescription-management.component.html',
  styleUrl: './prescription-management.component.css'
})
export class PrescriptionManagementComponent implements OnInit {

  role = '';
  userId = 0;

  consultations: ConsultationModel[] = [];
  prescriptions: PrescriptionModel[] = [];
  selectedPrescription: PrescriptionModel[] = [];

  consultationId = 0;
  prescriptionId = 0;

  prescription_date = new Date().toISOString().split('T')[0];
  remarks = '';

  medicine_name = '';
  dosage = '';
  frequency = '';
  duration = '';
  instructions = '';

  selectedSort = 'newest';

  message = '';
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private consultationService: ConsultationService,
    private prescriptionService: PrescriptionService
  ) { }

  ngOnInit(): void {

    this.role = this.authService.getRole() || '';
    this.userId = Number(this.authService.getRegId());

    if (this.role.toLowerCase() === 'doctor') {
      this.getConsultations();
    }
    else if (this.role.toLowerCase() === 'patient') {
      this.getPatientPrescriptions();
    }

  }

  get sortedPrescriptions(): PrescriptionModel[] {

    return [...this.prescriptions].sort((a, b) => {

      const dateA = new Date(a.prescription_date).getTime();
      const dateB = new Date(b.prescription_date).getTime();

      return this.selectedSort === 'oldest'
        ? dateA - dateB
        : dateB - dateA;

    });

  }

  getConsultations(): void {

    this.consultationService.getDoctorConsultations(this.userId).subscribe({
      next: (response) => {
        this.consultations = response;
        this.errorMessage = '';
      },
      error: (err) => {
        console.error('Error loading consultations:', err);
        this.errorMessage = 'Unable to load consultations. Please try again.';
      }
    });

  }

  createPrescription(): void {

    this.message = '';
    this.errorMessage = '';

    const selectedConsultation = this.consultations.find(
      consultation => consultation.consultation_id === Number(this.consultationId)
    );

    if (!selectedConsultation) {
      this.errorMessage = 'Please select a consultation.';
      return;
    }

    const prescriptionData: PrescriptionCreateDTO = {
      consultation_id: selectedConsultation.consultation_id,
      patient_id: selectedConsultation.patient_id,
      doctor_id: selectedConsultation.doctor_id,
      prescription_date: this.prescription_date,
      remarks: this.remarks
    };

    this.prescriptionService.createPrescription(prescriptionData).subscribe({
      next: (response) => {

        this.prescriptionId = response;

        this.message = 'Prescription created successfully. Prescription ID: ' + response;
        this.errorMessage = '';

      },
      error: (err) => {

        console.error('Error creating prescription:', err);

        this.errorMessage = 'Unable to create prescription. Please try again.';
        this.message = '';

      }
    });

  }

  addPrescriptionItem(): void {

    this.message = '';
    this.errorMessage = '';

    if (this.prescriptionId <= 0) {
      this.errorMessage = 'Please create a prescription first.';
      return;
    }

    const itemData: PrescriptionItemDTO = {
      prescription_id: this.prescriptionId,
      medicine_name: this.medicine_name,
      dosage: this.dosage,
      frequency: this.frequency,
      duration: this.duration,
      instructions: this.instructions
    };

    this.prescriptionService.addPrescriptionItem(itemData).subscribe({
      next: (response) => {

        this.message = response || 'Prescription item added successfully.';
        this.errorMessage = '';

        this.medicine_name = '';
        this.dosage = '';
        this.frequency = '';
        this.duration = '';
        this.instructions = '';

        this.getPrescriptionDetails(this.prescriptionId);

      },
      error: (err) => {

        console.error('Error adding prescription item:', err);

        this.errorMessage = 'Unable to add prescription item. Please try again.';
        this.message = '';

      }
    });

  }

  getPatientPrescriptions(): void {

    this.prescriptionService.getPatientPrescriptions(this.userId).subscribe({
      next: (response) => {
        this.prescriptions = response;
        this.errorMessage = '';
      },
      error: (err) => {
        console.error('Error loading prescriptions:', err);
        this.errorMessage = 'Unable to load prescriptions. Please try again.';
      }
    });

  }

  getPrescriptionDetails(id: number): void {

    this.prescriptionService.getPrescriptionById(id).subscribe({
      next: (response) => {
        this.selectedPrescription = response;
        this.errorMessage = '';
      },
      error: (err) => {
        console.error('Error loading prescription details:', err);
        this.errorMessage = 'Unable to load prescription details. Please try again.';
      }
    });

  }

  viewPrescription(id: number): void {

    this.message = '';
    this.errorMessage = '';

    this.prescriptionId = id;
    this.selectedPrescription = [];

    this.getPrescriptionDetails(id);

  }

}
