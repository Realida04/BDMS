using Microsoft.EntityFrameworkCore.Storage.ValueConversion.Internal;

namespace Backend.DTOs.BloodRequestDTO
{
    public class CreateBloodRequestDTO
    {
     
        public string BloodType { get; set; }
        public string Quantity { get; set; }
        public int HospitalId { get; set; }
        public int PatientId { get; set; }
        public DateOnly? RequestDate { get; set; }
    }
}
