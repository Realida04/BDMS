namespace Backend.DTOs.DonorDTO
{
    public class CreateDonorDTO
    {
        public int DonorId { get; set; }
        public string Name { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string PhoneNumber { get; set; } = null!;
        public string BloodType { get; set; } = null!;
   
    }
}
