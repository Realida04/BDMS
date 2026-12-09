namespace Backend.DTOs.BloodRequestDTO
{
    public class UpdateBloodRequestDTO
    {
        public string BloodType { get; set; }
        public string Quantity { get; set; }
        public DateOnly? RequestDate { get; set; }


    }
}
