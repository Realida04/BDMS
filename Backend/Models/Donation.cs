using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace Backend.Models;

[Table("Donation")]
public partial class Donation
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int DonationId { get; set; }

    [StringLength(255)]
    [Unicode(false)]
    public string BloodType { get; set; } = null!;

    public DateOnly? DonationDate { get; set; }

    [StringLength(255)]
    [Unicode(false)]
    public string Quantity { get; set; } = null!;

    public int DonorId { get; set; }

    public int HospitalId { get; set; }

    [ForeignKey("DonorId")]
    [InverseProperty("Donations")]
    public virtual Donor Donor { get; set; } = null!;

    [ForeignKey("HospitalId")]
    [InverseProperty("Donations")]
    public virtual Hospital Hospital { get; set; } = null!;

    [InverseProperty("Donation")]
    public virtual ICollection<RequestDonation> RequestDonations { get; set; } = new List<RequestDonation>();
}
