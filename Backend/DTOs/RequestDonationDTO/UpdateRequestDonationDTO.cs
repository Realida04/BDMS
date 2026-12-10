namespace Backend.DTOs.RequestDonationDTO
{
    public class UpdateRequestDonationDTO
    {
        public int BloodRequestId { get; set; }

        public int DonationId { get; set; }

        public string Quantity { get; set; }
    }
}
