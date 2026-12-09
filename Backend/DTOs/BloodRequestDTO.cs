namespace Backend.DTOs
{
    public class BloodRequestDTO
    {
        public int BloodType { get; set; }
        public int Quantity { get; set; }
        public DateOnly? RequestDate { get; set; }


    }
}
