using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace Backend.DTOs
{
    public class DonationDTO
    {
        public string BloodType { get; set; } = null!;
        public int Quantity { get; set; }

        public DateOnly? DonationDate { get; set; }

       
    }
}
