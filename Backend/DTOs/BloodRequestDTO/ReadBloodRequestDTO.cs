namespace Backend.DTOs.BloodRequestDTO
{
    public class ReadBloodRequestDTO
    {
        public int BloodRequestId { get; set; }
        public string BloodType { get; set; }
        public string Quantity { get; set; }
        public string ?Name { get; set; }
        public string? Email { get; set; }
        public string ?Phone { get; set; }
        public string? Urgency { get; set; }
        public int? Age { get; set; }
        public DateOnly? RequestDate { get; set; }
    }
}
