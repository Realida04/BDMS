namespace Backend.DTOs.DonationDTO
{
    public class UpdateDonationDTO
    {
        public string BloodType { get; set; } = null!;
        public string Quantity { get; set; }
        public int HospitalId { get; set; }
        public int DonorId { get; set; }
        public DateOnly? DonationDate { get; set; }
    }
}
