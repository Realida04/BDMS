namespace Backend.DTOs.HospitalDTO
{
    public class createDonorDTO
    {
        public int DonorId { get; set; }
        public string Name { get; set; } = null!;
        public string Address { get; set; } = null!;
        public string PhoneNumber { get; set; } = null!;
    }
}
