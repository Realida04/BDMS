
using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Data;

public partial class ApplicationDbContext : DbContext
{
    
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<BloodRequest> BloodRequests { get; set; }

    public virtual DbSet<Donation> Donations { get; set; }

    public virtual DbSet<Donor> Donors { get; set; }

    public virtual DbSet<Hospital> Hospitals { get; set; }

    public virtual DbSet<Patient> Patients { get; set; }
   public virtual DbSet<User> Users { get; set; }
   public virtual DbSet<BloodStock> BloodStocks { get; set; }

    public virtual DbSet<RequestDonation> RequestDonations { get; set; }
   
   
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<BloodRequest>(entity =>
        {
            entity.HasKey(e => e.BloodRequestId).HasName("BloodRequest_PK");

            entity.Property(e => e.BloodRequestId).UseIdentityColumn();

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

            entity.Property(e => e.DonationId).UseIdentityColumn();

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

            entity.Property(e => e.DonorId).UseIdentityColumn();
        });

        modelBuilder.Entity<Hospital>(entity =>
        {
            entity.HasKey(e => e.HospitalId).HasName("Hospital_PK");

            entity.Property(e => e.HospitalId).UseIdentityColumn();
        });

        modelBuilder.Entity<BloodStock>(entity =>
        {
            
            entity.HasKey(e => e.BloodStockId)
                  .HasName("BloodStock_PK");

            entity.Property(e => e.BloodStockId)
                  .UseIdentityColumn();
        });
        modelBuilder.Entity<Patient>(entity =>
        {
            entity.HasKey(e => e.PatientId).HasName("Patient_PK");

            entity.Property(e => e.PatientId).UseIdentityColumn();
        });

        modelBuilder.Entity<RequestDonation>(entity =>
        {
            entity.HasKey(e => e.RequestDonationId).HasName("RequestDonation_PK");

            entity.Property(e => e.RequestDonationId).UseIdentityColumn();

            entity.HasOne(d => d.BloodRequest).WithMany(p => p.RequestDonations)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("RequestDonation_BloodRequest_FK");

            entity.HasOne(d => d.Donation).WithMany(p => p.RequestDonations)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("RequestDonation_Donation_FK");
        });

        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(e => e.UserId).HasName("User_PK");

            entity.Property(e => e.UserId)
                .UseIdentityColumn();

            entity.Property(e => e.UserName)
                .HasMaxLength(100)
                .IsRequired();

            entity.Property(e => e.PasswordHash)
                .HasMaxLength(255)
                .IsRequired();

            entity.Property(e => e.Email)
                .HasMaxLength(150)
                .IsRequired();

            entity.HasIndex(e => e.Email)
                .IsUnique()
                .HasDatabaseName("User_Email_UQ");

            entity.Property(e => e.Role)
                .HasMaxLength(50)
                .IsRequired();
        });

        OnModelCreatingPartial(modelBuilder);
    }
        
    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
