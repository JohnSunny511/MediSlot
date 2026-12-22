namespace MediSlot.DTOs
{
    public class PrescriptionCreateDTO
    {
        public int consultation_id { get; set; }
        public int patient_id { get; set; }
        public int doctor_id { get; set; }
        public DateTime prescription_date { get; set; }
        public string remarks { get; set; }

    }
}
