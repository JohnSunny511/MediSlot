namespace MediSlot.DTOs
{
    public class DoctorRegisterDTO
    {
        public string username { get; set; }
        public string password { get; set; }

        public string doctor_name { get; set; }
        public string specialization { get; set; }
        public string qualification { get; set; }
        public int experience_years { get; set; }
        public decimal consultation_fee { get; set; }
        public string phone { get; set; }
        public string email { get; set; }
    }
}
