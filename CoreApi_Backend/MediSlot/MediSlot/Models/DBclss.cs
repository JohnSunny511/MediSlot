
using System.Data;
using System.Data.SqlClient;
using MediSlot.DTOs;
using MediSlot.Models;

namespace MediSlot.Models
{
    public class DBclss
    {
        SqlConnection con = new SqlConnection(@"server=LAPTOP-QK9QR22V\SQLEXPRESS;database=MediSlotDB;Integrated Security = true");

        // PATIENT REGISTRATION
        public string InsertPatientDB(PatientRegisterDTO obj)
        {
            SqlTransaction trans = null;

            try
            {
                con.Open();

                trans = con.BeginTransaction();

                // Get maximum registration ID
                SqlCommand cmd1 = new SqlCommand("sp_GetMaxRegId", con, trans);
                cmd1.CommandType = CommandType.StoredProcedure;

                int maxid = Convert.ToInt32(cmd1.ExecuteScalar());

                int regid = maxid + 1;

                // Insert patient login and profile
                SqlCommand cmd2 = new SqlCommand("sp_PatientRegister", con, trans);
                cmd2.CommandType = CommandType.StoredProcedure;

                cmd2.Parameters.AddWithValue("@reg_id", regid);
                cmd2.Parameters.AddWithValue("@username", obj.username);
                cmd2.Parameters.AddWithValue("@password", obj.password);
                cmd2.Parameters.AddWithValue("@patient_name", obj.patient_name);
                cmd2.Parameters.AddWithValue("@dob", obj.dob);
                cmd2.Parameters.AddWithValue("@gender", obj.gender);
                cmd2.Parameters.AddWithValue("@phone", obj.phone);
                cmd2.Parameters.AddWithValue("@email", obj.email);
                cmd2.Parameters.AddWithValue("@address", obj.address);

                cmd2.ExecuteNonQuery();

                trans.Commit();

                return "Patient registered successfully. Registration ID: " + regid;
            }
            catch (Exception ex)
            {
                if (trans != null)
                {
                    trans.Rollback();
                }

                return ex.Message;
            }
            finally
            {
                if (con.State == ConnectionState.Open)
                {
                    con.Close();
                }
            }
        }



        // DOCTOR REGISTRATION
        public string InsertDoctorDB(DoctorRegisterDTO obj)
        {
            SqlTransaction trans = null;

            try
            {
                con.Open();

                trans = con.BeginTransaction();

                // Get maximum registration ID
                SqlCommand cmd1 = new SqlCommand("sp_GetMaxRegId", con, trans);
                cmd1.CommandType = CommandType.StoredProcedure;

                int maxid = Convert.ToInt32(cmd1.ExecuteScalar());

                int regid = maxid + 1;

                // Insert patient login and profile
                SqlCommand cmd2 = new SqlCommand("sp_DoctorRegister", con, trans);
                cmd2.CommandType = CommandType.StoredProcedure;

                cmd2.Parameters.AddWithValue("@reg_id", regid);
                cmd2.Parameters.AddWithValue("@username", obj.username);
                cmd2.Parameters.AddWithValue("@password", obj.password);
                cmd2.Parameters.AddWithValue("@doctor_name", obj.doctor_name);
                cmd2.Parameters.AddWithValue("@specialization", obj.specialization);
                cmd2.Parameters.AddWithValue("@qualification", obj.qualification);
                cmd2.Parameters.AddWithValue("@experience_years", obj.experience_years);
                cmd2.Parameters.AddWithValue("@consultation_fee", obj.consultation_fee);
                cmd2.Parameters.AddWithValue("@phone", obj.phone);
                cmd2.Parameters.AddWithValue("@email", obj.email);

                cmd2.ExecuteNonQuery();

                trans.Commit();

                return "Doctor registered successfully. Registration ID: " + regid;
            }
            catch (Exception ex)
            {
                if (trans != null)
                {
                    trans.Rollback();
                }

                return ex.Message;
            }
            finally
            {
                if (con.State == ConnectionState.Open)
                {
                    con.Close();
                }
            }
        }


        // LOGIN
        public Loginclss LoginDB(LoginDTO obj)
        {
            Loginclss getdata = null;

            SqlCommand cmd = new SqlCommand("sp_Login", con);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@username", obj.username);
            cmd.Parameters.AddWithValue("@password", obj.password);

            con.Open();

            SqlDataReader sdr = cmd.ExecuteReader();

            if (sdr.Read())
            {
                getdata = new Loginclss
                {
                    reg_id = Convert.ToInt32(sdr["reg_id"]),
                    username = sdr["username"].ToString(),
                    role = sdr["role"].ToString()
                };
            }

            con.Close();

            return getdata;
        }



        // GET PATIENT PROFILE
        public Patientclss SelectPatientDB(int id)
        {
            Patientclss getdata = null;

            SqlCommand cmd = new SqlCommand("sp_GetPatientProfile", con);
            cmd.CommandType = CommandType.StoredProcedure;
            cmd.Parameters.AddWithValue("@patient_id", id);

            con.Open();

            SqlDataReader sdr = cmd.ExecuteReader();

            if (sdr.Read())
            {
                getdata = new Patientclss
                {
                    patient_id = Convert.ToInt32(sdr["patient_id"]),
                    patient_name = sdr["patient_name"].ToString(),
                    dob = Convert.ToDateTime(sdr["dob"]),
                    gender = sdr["gender"].ToString(),
                    phone = sdr["phone"].ToString(),
                    email = sdr["email"].ToString(),
                    address = sdr["address"].ToString()
                };
            }

            con.Close();

            return getdata;
        }



        // GET DOCTOR PROFILE
        public Doctorclss SelectDoctorDB(int id)
        {
            Doctorclss getdata = null;

            SqlCommand cmd = new SqlCommand("sp_GetDoctorById", con);
            cmd.CommandType = CommandType.StoredProcedure;
            cmd.Parameters.AddWithValue("@doctor_id", id);

            con.Open();

            SqlDataReader sdr = cmd.ExecuteReader();

            if (sdr.Read())
            {
                getdata = new Doctorclss
                {
                    doctor_id = Convert.ToInt32(sdr["doctor_id"]),
                    doctor_name = sdr["doctor_name"].ToString(),
                    specialization = sdr["specialization"].ToString(),
                    qualification = sdr["qualification"].ToString(),
                    experience_years = Convert.ToInt32(sdr["experience_years"]),
                    consultation_fee = Convert.ToDecimal(sdr["consultation_fee"]),
                    phone = sdr["phone"].ToString(),
                    email = sdr["email"].ToString()
                };
            }

            con.Close();

            return getdata;
        }




        public List<Doctorclss> SelectAllDoctorsDB()
        {
            List<Doctorclss> lst = new List<Doctorclss>();

            con.Open();

            SqlCommand cmd = new SqlCommand("sp_GetAllDoctors", con);
            cmd.CommandType = CommandType.StoredProcedure;

            SqlDataReader dr = cmd.ExecuteReader();

            while (dr.Read())
            {
                Doctorclss obj = new Doctorclss();

                obj.doctor_id = Convert.ToInt32(dr["doctor_id"]);
                obj.doctor_name = dr["doctor_name"].ToString();
                obj.specialization = dr["specialization"].ToString();
                obj.qualification = dr["qualification"].ToString();
                obj.experience_years = Convert.ToInt32(dr["experience_years"]);
                obj.consultation_fee = Convert.ToDecimal(dr["consultation_fee"]);
                obj.phone = dr["phone"].ToString();
                obj.email = dr["email"].ToString();

                lst.Add(obj);
            }

            con.Close();

            return lst;
        }




        public List<Doctorclss> SearchDoctorsDB(string specialization)
        {
            List<Doctorclss> lst = new List<Doctorclss>();

            con.Open();

            SqlCommand cmd = new SqlCommand("sp_SearchDoctors", con);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@specialization", specialization);

            SqlDataReader dr = cmd.ExecuteReader();

            while (dr.Read())
            {
                Doctorclss obj = new Doctorclss();

                obj.doctor_id = Convert.ToInt32(dr["doctor_id"]);
                obj.doctor_name = dr["doctor_name"].ToString();
                obj.specialization = dr["specialization"].ToString();
                obj.qualification = dr["qualification"].ToString();
                obj.experience_years = Convert.ToInt32(dr["experience_years"]);
                obj.consultation_fee = Convert.ToDecimal(dr["consultation_fee"]);
                obj.phone = dr["phone"].ToString();
                obj.email = dr["email"].ToString();

                lst.Add(obj);
            }

            con.Close();

            return lst;
        }



        public List<Patientclss> SelectAllPatientsDB()
        {
            List<Patientclss> lst = new List<Patientclss>();

            con.Open();

            SqlCommand cmd = new SqlCommand("sp_GetAllPatients", con);
            cmd.CommandType = CommandType.StoredProcedure;

            SqlDataReader dr = cmd.ExecuteReader();

            while (dr.Read())
            {
                Patientclss obj = new Patientclss();

                obj.patient_id = Convert.ToInt32(dr["patient_id"]);
                obj.patient_name = dr["patient_name"].ToString();
                obj.dob = Convert.ToDateTime(dr["dob"]);
                obj.gender = dr["gender"].ToString();
                obj.phone = dr["phone"].ToString();
                obj.email = dr["email"].ToString();
                obj.address = dr["address"].ToString();

                lst.Add(obj);
            }

            con.Close();

            return lst;
        }



        public string BookAppointmentDB(BookAppointmentDTO obj)
        {
            con.Open();

            SqlCommand cmd = new SqlCommand("sp_BookAppointment", con);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@patient_id", obj.patient_id);
            cmd.Parameters.AddWithValue("@doctor_id", obj.doctor_id);
            cmd.Parameters.AddWithValue("@appointment_date", obj.appointment_date);
            cmd.Parameters.AddWithValue("@appointment_time", obj.appointment_time);
            cmd.Parameters.AddWithValue("@reason", obj.reason);

            cmd.ExecuteNonQuery();

            con.Close();

            return "Appointment Booked Successfully";
        }


        public List<Appointmentclss> SelectPatientAppointmentsDB(int patient_id)
        {
            List<Appointmentclss> lst = new List<Appointmentclss>();

            con.Open();

            SqlCommand cmd = new SqlCommand("sp_GetPatientAppointments", con);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@patient_id", patient_id);

            SqlDataReader dr = cmd.ExecuteReader();

            while (dr.Read())
            {
                Appointmentclss obj = new Appointmentclss();

                obj.appointment_id = Convert.ToInt32(dr["appointment_id"]);
                obj.patient_id = Convert.ToInt32(dr["patient_id"]);
                obj.doctor_id = Convert.ToInt32(dr["doctor_id"]);
                obj.doctor_name = dr["doctor_name"].ToString();
                obj.specialization = dr["specialization"].ToString();
                obj.appointment_date = Convert.ToDateTime(dr["appointment_date"]);
                obj.appointment_time = (TimeSpan)dr["appointment_time"];
                obj.reason = dr["reason"].ToString();
                obj.status = dr["status"].ToString();

                lst.Add(obj);
            }

            con.Close();

            return lst;
        }






        public List<Appointmentclss> SelectDoctorAppointmentsDB(int doctor_id)
        {
            List<Appointmentclss> lst = new List<Appointmentclss>();

            con.Open();

            SqlCommand cmd = new SqlCommand("sp_GetDoctorAppointments", con);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@doctor_id", doctor_id);

            SqlDataReader dr = cmd.ExecuteReader();

            while (dr.Read())
            {
                Appointmentclss obj = new Appointmentclss();

                obj.appointment_id = Convert.ToInt32(dr["appointment_id"]);
                obj.patient_id = Convert.ToInt32(dr["patient_id"]);
                obj.doctor_id = doctor_id;
                obj.patient_name = dr["patient_name"].ToString();
                obj.appointment_date = Convert.ToDateTime(dr["appointment_date"]);
                obj.appointment_time = (TimeSpan)dr["appointment_time"];
                obj.reason = dr["reason"].ToString();
                obj.status = dr["status"].ToString();

                lst.Add(obj);
            }

            con.Close();

            return lst;
        }






        public Appointmentclss SelectAppointmentDB(int appointment_id)
        {
            Appointmentclss obj = new Appointmentclss();

            con.Open();

            SqlCommand cmd = new SqlCommand("sp_GetAppointmentById", con);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@appointment_id", appointment_id);

            SqlDataReader dr = cmd.ExecuteReader();

            if (dr.Read())
            {
                obj.appointment_id = Convert.ToInt32(dr["appointment_id"]);
                obj.patient_id = Convert.ToInt32(dr["patient_id"]);
                obj.doctor_id = Convert.ToInt32(dr["doctor_id"]);
                obj.patient_name = dr["patient_name"].ToString();
                obj.doctor_name = dr["doctor_name"].ToString();
                obj.appointment_date = Convert.ToDateTime(dr["appointment_date"]);
                obj.appointment_time = (TimeSpan)dr["appointment_time"];
                obj.reason = dr["reason"].ToString();
                obj.status = dr["status"].ToString();
            }

            con.Close();

            return obj;
        }






        public string UpdateAppointmentStatusDB(UpdateAppointmentStatusDTO obj)
        {
            con.Open();

            SqlCommand cmd = new SqlCommand("sp_UpdateAppointmentStatus", con);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@appointment_id", obj.appointment_id);
            cmd.Parameters.AddWithValue("@status", obj.status);

            cmd.ExecuteNonQuery();

            con.Close();

            return "Appointment Status Updated Successfully";
        }




        public string AddConsultationDB(AddConsultationDTO obj)
        {
            con.Open();

            SqlCommand cmd = new SqlCommand("sp_AddConsultation", con);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@appointment_id", obj.appointment_id);
            cmd.Parameters.AddWithValue("@patient_id", obj.patient_id);
            cmd.Parameters.AddWithValue("@doctor_id", obj.doctor_id);
            cmd.Parameters.AddWithValue("@symptoms", obj.symptoms);
            cmd.Parameters.AddWithValue("@diagnosis", obj.diagnosis);
            cmd.Parameters.AddWithValue("@doctor_notes", obj.doctor_notes);
            cmd.Parameters.AddWithValue("@consultation_date", obj.consultation_date);

            cmd.ExecuteNonQuery();

            con.Close();

            return "Consultation Added Successfully";
        }





        public List<Consultationclss> SelectPatientConsultationsDB(int patient_id)
        {
            List<Consultationclss> lst = new List<Consultationclss>();

            con.Open();

            SqlCommand cmd = new SqlCommand("sp_GetPatientConsultations", con);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@patient_id", patient_id);

            SqlDataReader dr = cmd.ExecuteReader();

            while (dr.Read())
            {
                Consultationclss obj = new Consultationclss();

                obj.consultation_id = Convert.ToInt32(dr["consultation_id"]);
                obj.appointment_id = Convert.ToInt32(dr["appointment_id"]);
                obj.patient_id = Convert.ToInt32(dr["patient_id"]);
                obj.doctor_id = Convert.ToInt32(dr["doctor_id"]);
                obj.doctor_name = dr["doctor_name"].ToString();
                obj.specialization = dr["specialization"].ToString();
                obj.symptoms = dr["symptoms"].ToString();
                obj.diagnosis = dr["diagnosis"].ToString();
                obj.doctor_notes = dr["doctor_notes"].ToString();
                obj.consultation_date = Convert.ToDateTime(dr["consultation_date"]);

                lst.Add(obj);
            }

            con.Close();

            return lst;
        }




        public List<Consultationclss> SelectDoctorConsultationsDB(int doctor_id)
        {
            List<Consultationclss> lst = new List<Consultationclss>();

            con.Open();

            SqlCommand cmd = new SqlCommand("sp_GetDoctorConsultations", con);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@doctor_id", doctor_id);

            SqlDataReader dr = cmd.ExecuteReader();

            while (dr.Read())
            {
                Consultationclss obj = new Consultationclss();

                obj.consultation_id = Convert.ToInt32(dr["consultation_id"]);
                obj.appointment_id = Convert.ToInt32(dr["appointment_id"]);
                obj.patient_id = Convert.ToInt32(dr["patient_id"]);
                obj.doctor_id = doctor_id;
                obj.patient_name = dr["patient_name"].ToString();
                obj.symptoms = dr["symptoms"].ToString();
                obj.diagnosis = dr["diagnosis"].ToString();
                obj.doctor_notes = dr["doctor_notes"].ToString();
                obj.consultation_date = Convert.ToDateTime(dr["consultation_date"]);

                lst.Add(obj);
            }

            con.Close();

            return lst;
        }



        public int CreatePrescriptionDB(PrescriptionCreateDTO obj)
        {
            con.Open();

            SqlCommand cmd = new SqlCommand("sp_CreatePrescription", con);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@consultation_id", obj.consultation_id);
            cmd.Parameters.AddWithValue("@patient_id", obj.patient_id);
            cmd.Parameters.AddWithValue("@doctor_id", obj.doctor_id);
            cmd.Parameters.AddWithValue("@prescription_date", obj.prescription_date);
            cmd.Parameters.AddWithValue("@remarks", obj.remarks);

            int prescription_id = Convert.ToInt32(cmd.ExecuteScalar());

            con.Close();

            return prescription_id;
        }



        public string AddPrescriptionItemDB(PrescriptionItemDTO obj)
        {
            con.Open();

            SqlCommand cmd = new SqlCommand("sp_AddPrescriptionItem", con);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@prescription_id", obj.prescription_id);
            cmd.Parameters.AddWithValue("@medicine_name", obj.medicine_name);
            cmd.Parameters.AddWithValue("@dosage", obj.dosage);
            cmd.Parameters.AddWithValue("@frequency", obj.frequency);
            cmd.Parameters.AddWithValue("@duration", obj.duration);
            cmd.Parameters.AddWithValue("@instructions", obj.instructions);

            cmd.ExecuteNonQuery();

            con.Close();

            return "Prescription Item Added Successfully";
        }




        public List<Prescriptionclss> SelectPatientPrescriptionsDB(int patient_id)
        {
            List<Prescriptionclss> lst = new List<Prescriptionclss>();

            con.Open();

            SqlCommand cmd = new SqlCommand("sp_GetPatientPrescriptions", con);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@patient_id", patient_id);

            SqlDataReader dr = cmd.ExecuteReader();

            while (dr.Read())
            {
                Prescriptionclss obj = new Prescriptionclss();

                obj.prescription_id = Convert.ToInt32(dr["prescription_id"]);
                obj.consultation_id = Convert.ToInt32(dr["consultation_id"]);
                obj.patient_id = patient_id;
                obj.prescription_date = Convert.ToDateTime(dr["prescription_date"]);
                obj.remarks = dr["remarks"].ToString();
                obj.doctor_name = dr["doctor_name"].ToString();

                obj.item_id = Convert.ToInt32(dr["item_id"]);
                obj.medicine_name = dr["medicine_name"].ToString();
                obj.dosage = dr["dosage"].ToString();
                obj.frequency = dr["frequency"].ToString();
                obj.duration = dr["duration"].ToString();
                obj.instructions = dr["instructions"].ToString();

                lst.Add(obj);
            }

            con.Close();

            return lst;
        }



        public List<Prescriptionclss> SelectPrescriptionByIdDB(int prescription_id)
        {
            List<Prescriptionclss> lst = new List<Prescriptionclss>();

            con.Open();

            SqlCommand cmd = new SqlCommand("sp_GetPrescriptionById", con);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@prescription_id", prescription_id);

            SqlDataReader dr = cmd.ExecuteReader();

            while (dr.Read())
            {
                Prescriptionclss obj = new Prescriptionclss();

                obj.prescription_id = Convert.ToInt32(dr["prescription_id"]);
                obj.consultation_id = Convert.ToInt32(dr["consultation_id"]);
                obj.patient_id = Convert.ToInt32(dr["patient_id"]);
                obj.doctor_id = Convert.ToInt32(dr["doctor_id"]);
                obj.prescription_date = Convert.ToDateTime(dr["prescription_date"]);
                obj.remarks = dr["remarks"].ToString();

                obj.item_id = dr.IsDBNull(dr.GetOrdinal("item_id"))
            ? 0
            : Convert.ToInt32(dr["item_id"]);

                obj.medicine_name = dr.IsDBNull(dr.GetOrdinal("medicine_name"))
                    ? ""
                    : dr["medicine_name"].ToString();

                obj.dosage = dr.IsDBNull(dr.GetOrdinal("dosage"))
                    ? ""
                    : dr["dosage"].ToString();

                obj.frequency = dr.IsDBNull(dr.GetOrdinal("frequency"))
                    ? ""
                    : dr["frequency"].ToString();

                obj.duration = dr.IsDBNull(dr.GetOrdinal("duration"))
                    ? ""
                    : dr["duration"].ToString();

                obj.instructions = dr.IsDBNull(dr.GetOrdinal("instructions"))
                    ? ""
                    : dr["instructions"].ToString();

                lst.Add(obj);
            }

            con.Close();

            return lst;
        }









    }
}
