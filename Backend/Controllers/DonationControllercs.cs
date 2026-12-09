using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Backend.Models;
using Backend.Data;
namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DonationControllercs : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        public DonationControllercs(ApplicationDbContext context)
        {
            _context = context;
        }

        //GET: api/Donation
        [HttpGet]
        public async Task<IActionResult> GetDonation()
        {
            var donations = await _context.Donations.ToListAsync();
            return Ok(donations);

        }

        //GET: api/Donation/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult>GetDonation(int id)
        {
            var donation = await _context.Donations.FindAsync(id);
            if (donation == null)
                return NotFound();
            return Ok(donation);
        }

        //POST: api/Donation
        [HttpPost]
        public async Task<IActionResult>CreateDonation(Donation donation)
        {
            _context.Donations.Add(donation);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetDonation),
                new { id = donation.DonationId },
                donation);
        }

        //PUT: api/Donation
        [HttpPut]
        public async Task<IActionResult> UpdateDonation(int id, Donation donation)
        {
            var existingDonation = await _context.Donations.FindAsync(id);
                if (existingDonation == null)
                return NotFound();

            existingDonation.BloodType = donation.BloodType;
            existingDonation.DonationDate = donation.DonationDate;
            existingDonation.Quantity = donation.Quantity;
            await _context.SaveChangesAsync();
            return Ok(existingDonation);
        }

        //DELETE: api/Donation/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult>DeleteDonor(int id)
        {
            var existingDonation = await _context.Donations.FindAsync(id);
            if (existingDonation == null)
                return NotFound();
            _context.Donations.Remove(existingDonation);
            await _context.SaveChangesAsync();
            return NoContent(); ;
        }

    }
}
