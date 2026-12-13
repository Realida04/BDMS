namespace Backend.DTOs.HospitalDTO
{
    public class CreateHospitalDTO
    {
       
        public string Name { get; set; } = null!;
        public string Address { get; set; } = null!;
        public string PhoneNumber { get; set; } = null!;
    }
}
