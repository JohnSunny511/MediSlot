namespace MediSlot.DTOs
{
    public class PatientRegisterDTO
    {
        public string username { get; set; }
        public string password { get; set; }

        public string patient_name { get; set; }
        public DateTime dob { get; set; }
        public string gender { get; set; }
        public string phone { get; set; }
        public string email { get; set; }
        public string address { get; set; }
    }
}
