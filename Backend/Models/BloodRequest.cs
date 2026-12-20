using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace Backend.Models;

[Table("BloodRequest")]
public partial class BloodRequest
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int BloodRequestId { get; set; }

    public string BloodType { get; set; }

    public string Quantity { get; set; }

    public string? Name { get; set; }
    public string ?Email { get; set; }
    public string ?Phone { get; set; }
    public string? Urgency { get; set; }
    public int? Age { get; set; }
    public DateOnly? RequestDate { get; set; }

    [StringLength(25)]
    [Unicode(false)]
    public string? RequestStatus { get; set; }

    [Column("patientId")]
    public int ? PatientId { get; set; }

    public int ? HospitalId { get; set; }

    [ForeignKey("HospitalId")]
    [InverseProperty("BloodRequests")]
    public virtual Hospital? Hospital { get; set; } = null!;

    [ForeignKey("PatientId")]
    [InverseProperty("BloodRequests")]
    public virtual Patient ? Patient { get; set; } = null!;

    [InverseProperty("BloodRequest")]
    public virtual ICollection<RequestDonation> RequestDonations { get; set; } = new List<RequestDonation>();
}
