using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace Backend.Models;

[Table("RequestDonation")]
public partial class RequestDonation
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int RequestDonationId { get; set; }

    public string Quantity { get; set; }

    public int BloodRequestId { get; set; }

    public int DonationId { get; set; }

    [ForeignKey("BloodRequestId")]
    [InverseProperty("RequestDonations")]
    public virtual BloodRequest BloodRequest { get; set; } = null!;

    [ForeignKey("DonationId")]
    [InverseProperty("RequestDonations")]
    public virtual Donation Donation { get; set; } = null!;
}
