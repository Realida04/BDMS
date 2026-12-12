using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace Backend.Models;

[Table("Hospital")]
public partial class Hospital
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int HospitalId { get; set; }

    [StringLength(1)]
    [Unicode(false)]
    public string Name { get; set; } = null!;

    [StringLength(1)]
    [Unicode(false)]
    public string Address { get; set; } = null!;

    [StringLength(30)]
    [Unicode(false)]
    public string PhoneNumber { get; set; } = null!;

    [InverseProperty("Hospital")]
    public virtual ICollection<BloodRequest> BloodRequests { get; set; } = new List<BloodRequest>();

    [InverseProperty("Hospital")]
    public virtual ICollection<Donation> Donations { get; set; } = new List<Donation>();
}
