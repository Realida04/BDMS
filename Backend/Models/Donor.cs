using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace Backend.Models;

[Table("Donor")]
public partial class Donor
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int DonorId { get; set; }

    [StringLength(255)]
    [Unicode(false)]
    public string Name { get; set; } 

    [StringLength(255)]
    [Unicode(false)]
    public string Email { get; set; }

    [Column("phoneNumber")]
    [StringLength(25)]
    [Unicode(false)]
    public string PhoneNumber { get; set; } = null!;

    public int Age { get; set; } 
    public string Address { get; set; } = null!;
    public string Gender { get; set; } = null!;



    [StringLength(10)]
    [Unicode(false)]
    public string BloodType { get; set; } = null!;

    [InverseProperty("Donor")]
    public virtual ICollection<Donation> Donations { get; set; } = new List<Donation>();
    //public DateOnly LastDonationDate { get; internal set; }
}
