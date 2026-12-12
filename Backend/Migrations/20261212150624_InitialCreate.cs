using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Backend.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Donor",
                columns: table => new
                {
                    DonorId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "varchar(255)", unicode: false, maxLength: 255, nullable: false),
                    Email = table.Column<string>(type: "varchar(255)", unicode: false, maxLength: 255, nullable: false),
                    phoneNumber = table.Column<string>(type: "varchar(25)", unicode: false, maxLength: 25, nullable: false),
                    BloodType = table.Column<string>(type: "varchar(10)", unicode: false, maxLength: 10, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("Donor_PK", x => x.DonorId);
                });

            migrationBuilder.CreateTable(
                name: "Hospital",
                columns: table => new
                {
                    HospitalId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "varchar(1)", unicode: false, maxLength: 1, nullable: false),
                    Address = table.Column<string>(type: "varchar(1)", unicode: false, maxLength: 1, nullable: false),
                    PhoneNumber = table.Column<string>(type: "varchar(30)", unicode: false, maxLength: 30, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("Hospital_PK", x => x.HospitalId);
                });

            migrationBuilder.CreateTable(
                name: "Patient",
                columns: table => new
                {
                    patientId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "varchar(255)", unicode: false, maxLength: 255, nullable: false),
                    Email = table.Column<string>(type: "varchar(255)", unicode: false, maxLength: 255, nullable: false),
                    PhoneNumber = table.Column<string>(type: "varchar(255)", unicode: false, maxLength: 255, nullable: false),
                    BloodType = table.Column<string>(type: "varchar(15)", unicode: false, maxLength: 15, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("Patient_PK", x => x.patientId);
                });

            migrationBuilder.CreateTable(
                name: "Donation",
                columns: table => new
                {
                    DonationId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BloodType = table.Column<string>(type: "varchar(255)", unicode: false, maxLength: 255, nullable: false),
                    DonationDate = table.Column<DateOnly>(type: "date", nullable: true),
                    Quantity = table.Column<string>(type: "varchar(255)", unicode: false, maxLength: 255, nullable: false),
                    DonorId = table.Column<int>(type: "int", nullable: false),
                    HospitalId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("Donation_PK", x => x.DonationId);
                    table.ForeignKey(
                        name: "Donation_Donor_FK",
                        column: x => x.DonorId,
                        principalTable: "Donor",
                        principalColumn: "DonorId");
                    table.ForeignKey(
                        name: "Donation_Hospital_FK",
                        column: x => x.HospitalId,
                        principalTable: "Hospital",
                        principalColumn: "HospitalId");
                });

            migrationBuilder.CreateTable(
                name: "BloodRequest",
                columns: table => new
                {
                    BloodRequestId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BloodType = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Quantity = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    RequestDate = table.Column<DateOnly>(type: "date", nullable: true),
                    RequestStatus = table.Column<string>(type: "varchar(25)", unicode: false, maxLength: 25, nullable: true),
                    patientId = table.Column<int>(type: "int", nullable: false),
                    HospitalId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("BloodRequest_PK", x => x.BloodRequestId);
                    table.ForeignKey(
                        name: "BloodRequest_Hospital_FK",
                        column: x => x.HospitalId,
                        principalTable: "Hospital",
                        principalColumn: "HospitalId");
                    table.ForeignKey(
                        name: "BloodRequest_Patient_FK",
                        column: x => x.patientId,
                        principalTable: "Patient",
                        principalColumn: "patientId");
                });

            migrationBuilder.CreateTable(
                name: "RequestDonation",
                columns: table => new
                {
                    RequestDonationId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Quantity = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BloodRequestId = table.Column<int>(type: "int", nullable: false),
                    DonationId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("RequestDonation_PK", x => x.RequestDonationId);
                    table.ForeignKey(
                        name: "RequestDonation_BloodRequest_FK",
                        column: x => x.BloodRequestId,
                        principalTable: "BloodRequest",
                        principalColumn: "BloodRequestId");
                    table.ForeignKey(
                        name: "RequestDonation_Donation_FK",
                        column: x => x.DonationId,
                        principalTable: "Donation",
                        principalColumn: "DonationId");
                });

            migrationBuilder.CreateIndex(
                name: "IX_BloodRequest_HospitalId",
                table: "BloodRequest",
                column: "HospitalId");

            migrationBuilder.CreateIndex(
                name: "IX_BloodRequest_patientId",
                table: "BloodRequest",
                column: "patientId");

            migrationBuilder.CreateIndex(
                name: "IX_Donation_DonorId",
                table: "Donation",
                column: "DonorId");

            migrationBuilder.CreateIndex(
                name: "IX_Donation_HospitalId",
                table: "Donation",
                column: "HospitalId");

            migrationBuilder.CreateIndex(
                name: "IX_RequestDonation_BloodRequestId",
                table: "RequestDonation",
                column: "BloodRequestId");

            migrationBuilder.CreateIndex(
                name: "IX_RequestDonation_DonationId",
                table: "RequestDonation",
                column: "DonationId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "RequestDonation");

            migrationBuilder.DropTable(
                name: "BloodRequest");

            migrationBuilder.DropTable(
                name: "Donation");

            migrationBuilder.DropTable(
                name: "Patient");

            migrationBuilder.DropTable(
                name: "Donor");

            migrationBuilder.DropTable(
                name: "Hospital");
        }
    }
}
