using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace Backend.DTOs.Donation
{
    public class ReadDonationDTO
    {
        public int DonationId { get; set; }
        public string BloodType { get; set; } = null!;
        public string Quantity { get; set; }

        public DateOnly? DonationDate { get; set; }

       
    }
}
