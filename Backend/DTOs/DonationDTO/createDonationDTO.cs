namespace Backend.DTOs.DonationDTO
{
    public class CreateDonationDTO
    {
       
        public string BloodType { get; set; } = null!;
        public string Quantity { get; set; }

    public int DonorId { get; set; } 
       public int HospitalId { get; set; }
        public DateOnly? DonationDate { get; set; }
    }
}
