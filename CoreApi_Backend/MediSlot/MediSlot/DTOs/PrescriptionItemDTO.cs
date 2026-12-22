namespace MediSlot.DTOs
{
    public class PrescriptionItemDTO
    {
        public int prescription_id { get; set; }
        public string medicine_name { get; set; }
        public string dosage { get; set; }
        public string frequency { get; set; }
        public string duration { get; set; }
        public string instructions { get; set; }
    }
}
