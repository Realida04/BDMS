using System;
using System.Collections.Generic;
using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Data;

public partial class ApplicationDbContext : DbContext
{
    public ApplicationDbContext()
    {
    }

    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<BloodRequest> BloodRequests { get; set; }

    public virtual DbSet<Donation> Donations { get; set; }

    public virtual DbSet<Donor> Donors { get; set; }

    public virtual DbSet<Hospital> Hospitals { get; set; }

    public virtual DbSet<Patient> Patients { get; set; }

    public virtual DbSet<RequestDonation> RequestDonations { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseSqlServer("Data Source=sql5110.site4now.net;Initial Catalog=db_ad2026_blooddonormanageme;User Id=db_ad2026_blooddonormanageme_admin;Password=bloodDonor@123;Encrypt=True;TrustServerCertificate=True;");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<BloodRequest>(entity =>
        {
            entity.HasKey(e => e.BloodRequestId).HasName("BloodRequest_PK");

            entity.Property(e => e.BloodRequestId).ValueGeneratedNever();

            entity.HasOne(d => d.Hospital).WithMany(p => p.BloodRequests)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("BloodRequest_Hospital_FK");

            entity.HasOne(d => d.Patient).WithMany(p => p.BloodRequests)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("BloodRequest_Patient_FK");
        });

        modelBuilder.Entity<Donation>(entity =>
        {
            entity.HasKey(e => e.DonationId).HasName("Donation_PK");

            entity.Property(e => e.DonationId).ValueGeneratedNever();

            entity.HasOne(d => d.Donor).WithMany(p => p.Donations)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Donation_Donor_FK");

            entity.HasOne(d => d.Hospital).WithMany(p => p.Donations)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Donation_Hospital_FK");
        });

        modelBuilder.Entity<Donor>(entity =>
        {
            entity.HasKey(e => e.DonorId).HasName("Donor_PK");

            entity.Property(e => e.DonorId).ValueGeneratedNever();
        });

        modelBuilder.Entity<Hospital>(entity =>
        {
            entity.HasKey(e => e.HospitalId).HasName("Hospital_PK");

            entity.Property(e => e.HospitalId).ValueGeneratedNever();
        });

        modelBuilder.Entity<Patient>(entity =>
        {
            entity.HasKey(e => e.PatientId).HasName("Patient_PK");

            entity.Property(e => e.PatientId).ValueGeneratedNever();
        });

        modelBuilder.Entity<RequestDonation>(entity =>
        {
            entity.HasKey(e => e.RequestDonationId).HasName("RequestDonation_PK");

            entity.Property(e => e.RequestDonationId).ValueGeneratedNever();

            entity.HasOne(d => d.BloodRequest).WithMany(p => p.RequestDonations)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("RequestDonation_BloodRequest_FK");

            entity.HasOne(d => d.Donation).WithMany(p => p.RequestDonations)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("RequestDonation_Donation_FK");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
