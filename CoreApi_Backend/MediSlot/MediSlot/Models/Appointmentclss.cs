namespace MediSlot.Models
{
    public class Appointmentclss
    {
        public int appointment_id { get; set; }
        public int patient_id { get; set; }
        public string patient_name { get; set; }
        public int doctor_id { get; set; }
        public string doctor_name { get; set; }
        public string specialization { get; set; }
        public DateTime appointment_date { get; set; }
        public TimeSpan appointment_time { get; set; }
        public string reason { get; set; }
        public string status { get; set; }
    }
}
