namespace MediSlot.Models
{
    public class Consultationclss
    {
        public int consultation_id { get; set; }
        public int appointment_id { get; set; }
        public int patient_id { get; set; }
        public int doctor_id { get; set; }

        public string doctor_name { get; set; }
        public string specialization { get; set; }
        public string patient_name { get; set; }

        public string symptoms { get; set; }
        public string diagnosis { get; set; }
        public string doctor_notes { get; set; }
        public DateTime consultation_date { get; set; }
    }
}
