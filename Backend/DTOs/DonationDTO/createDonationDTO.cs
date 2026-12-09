namespace Backend.DTOs.DonationDTO
{
    public class createDonationDTO
    {
        public int DonationId { get; set; }
        public string BloodType { get; set; } = null!;
        public string Quantity { get; set; }

        public DateOnly? DonationDate { get; set; }
    }
}
