namespace Backend.DTOs.DonationDTO
{
    public class UpdateDonationDTO
    {
        public string BloodType { get; set; } = null!;
        public int Quantity { get; set; }
        public DateOnly? DonationDate { get; set; }
    }
}
