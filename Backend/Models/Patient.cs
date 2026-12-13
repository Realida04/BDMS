using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace Backend.Models;

[Table("Patient")]
public partial class Patient
{
    [Key]
    //[Column("patientId")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int PatientId { get; set; }

    [StringLength(255)]
    [Unicode(false)]
    public string Name { get; set; } = null!;

    [StringLength(255)]
    [Unicode(false)]
    public string Email { get; set; } = null!;

    [StringLength(255)]
    [Unicode(false)]
    public string PhoneNumber { get; set; } = null!;

    [StringLength(15)]
    [Unicode(false)]
    public string BloodType { get; set; } = null!;

    [InverseProperty("Patient")]
    public virtual ICollection<BloodRequest> BloodRequests { get; set; } = new List<BloodRequest>();
}
