namespace Backend.DTOs.DonorDTO
{
    public class ReadDonorDTO
    {
        public int DonorId { get; set; }
        public string Name { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string PhoneNumber { get; set; } = null!;
        public string BloodType { get; set; } = null!;
        public int Age { get; set; }
        public string Address { get; set; } = null!;
        public string gender { get; set; } = null!;

    }
}
