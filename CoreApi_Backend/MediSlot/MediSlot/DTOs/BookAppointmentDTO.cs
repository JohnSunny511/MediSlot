namespace MediSlot.DTOs
{
    public class BookAppointmentDTO
    {
        public int patient_id { get; set; }
        public int doctor_id { get; set; }
        public DateTime appointment_date { get; set; }
        public TimeSpan appointment_time { get; set; }
        public string reason { get; set; }
    }
}
