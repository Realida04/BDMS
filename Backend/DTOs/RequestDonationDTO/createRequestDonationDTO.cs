namespace Backend.DTOs.RequestDonationDTO
{
    public class CreateRequestDonationDTO
    {
        
        public int DonationId { get; set; }
        public int BloodRequestId { get; set; }
        public string Quantity { get; set; }
    }
}
