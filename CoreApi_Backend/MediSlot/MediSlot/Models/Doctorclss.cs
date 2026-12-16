namespace MediSlot.Models
{
    public class Doctorclss
    {
        public int doctor_id { get; set; }
        public string doctor_name { get; set; }
        public string specialization { get; set; }
        public string qualification { get; set; }
        public int experience_years { get; set; }
        public decimal consultation_fee { get; set; }
        public string phone { get; set; }
        public string email { get; set; }
    }
}
