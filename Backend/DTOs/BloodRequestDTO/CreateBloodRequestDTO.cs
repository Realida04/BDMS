namespace Backend.DTOs.BloodRequestDTO
{
    public class CreateBloodRequestDTO
    {
        public int BloodRequestId { get; set; }
        public string BloodType { get; set; }
        public string Quantity { get; set; }
        public DateOnly? RequestDate { get; set; }
    }
}
