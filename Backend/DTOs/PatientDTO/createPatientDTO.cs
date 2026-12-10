namespace Backend.DTOs.PatientDTO
{
    public class CreatePatientDTO
    {
        public int PatientId { get; set; }
        public string Name { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string PhoneNumber { get; set; } = null!;
        public string BloodType { get; set; } = null!;
    }
}
