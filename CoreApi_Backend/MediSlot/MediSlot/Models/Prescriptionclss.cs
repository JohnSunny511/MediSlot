namespace MediSlot.Models
{
    public class Prescriptionclss
    {
        public int prescription_id { get; set; }
        public int consultation_id { get; set; }
        public int patient_id { get; set; }
        public int doctor_id { get; set; }

        public DateTime prescription_date { get; set; }
        public string remarks { get; set; }

        public string doctor_name { get; set; }

        public int item_id { get; set; }
        public string medicine_name { get; set; }
        public string dosage { get; set; }
        public string frequency { get; set; }
        public string duration { get; set; }
        public string instructions { get; set; }
    }
}
