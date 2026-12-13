using AutoMapper;
using Backend.Data;
using Backend.DTOs.Donation;
using Backend.DTOs.DonationDTO;
using Backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
namespace Backend.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class DonationController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;
        public DonationController(ApplicationDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        //GET: api/Donation
        [HttpGet]
        public async Task<IActionResult> GetDonation()
        {
            var donations = await _context.Donations.ToListAsync();
            var donationDto = _mapper.Map<List<ReadDonationDTO>>(donations);
            return Ok(donationDto);

        }

        //GET: api/Donation/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult>GetDonation(int id)
        {
            var donation = await _context.Donations.FirstOrDefaultAsync(d=>d.DonationId == id);
            if (donation == null)
                return NotFound();
            var donationDto = _mapper.Map<ReadDonationDTO>(donation);
            return Ok(donationDto);
        }

        //POST: api/Donation
        [HttpPost]
        public async Task<IActionResult>CreateDonation(CreateDonationDTO createDonationDTO)
        {
            var donation = _mapper.Map<Donation>(createDonationDTO);
            _context.Donations.Add(donation);
            await _context.SaveChangesAsync();
            var donationDto = _mapper.Map<ReadDonationDTO>(donation);
            return CreatedAtAction(nameof(GetDonation),
                new { id = donation.DonationId },
                donationDto);
        }

        //PUT: api/Donation
        [HttpPut]
        public async Task<IActionResult> UpdateDonation(int id, UpdateDonationDTO updatedonationDTO)
        {
            var donation = await _context.Donations.FindAsync(id);
            if (donation == null)
                return NotFound();

            _mapper.Map(updatedonationDTO, donation);
            await _context.SaveChangesAsync();
            var donationDto = _mapper.Map<UpdateDonationDTO>(donation);
            return Ok(donationDto);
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

