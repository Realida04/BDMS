using Backend.Data;
using Backend.DTOs.RequestDonationDTO;
using Backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RequestDonationController : ControllerBase

    {
        private readonly ApplicationDbContext _context;
        public RequestDonationController(ApplicationDbContext context)
        {
            _context = context;
        }

        //GET: api/RequestDonation
        [HttpGet]
        public async Task<IActionResult> GetRequestDonations()
        {
            var requestDonations = await _context.RequestDonations
                .Select(r => new ReadRequestDonationDTO
                {
                    RequestDonationId = r.RequestDonationId,
                    Quantity = r.Quantity,

                })
                .ToListAsync();
            return Ok(requestDonations);

        }

        //GET: api/RequestDonation/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetRequestDonation(int id)
        {
            var requestDonation = await _context.RequestDonations
                .Where(r => r.RequestDonationId==id)
                .Select(r => new ReadRequestDonationDTO
                {
                  
                    Quantity = r.Quantity,
                })
                .FirstOrDefaultAsync();
            if (requestDonation==null)
                return NotFound();

            return Ok(requestDonation);
        }

        //POST: api/RequestDonation
        [HttpPost]
        public async Task<IActionResult> CreateRequestDonation( CreateRequestDonationDTO createRequestDonationDTO)
        {
            var requestDonation = new RequestDonation
            {
                BloodRequestId= createRequestDonationDTO.BloodRequestId,
                DonationId = createRequestDonationDTO.DonationId,
                Quantity = createRequestDonationDTO.Quantity,
            };

            
            _context.RequestDonations.Add(requestDonation);
            if (requestDonation == null)
            {
                return BadRequest(
                    $"BloodRequest ID {createRequestDonationDTO.BloodRequestId} does not exist."
                );
            }
            await _context.SaveChangesAsync();

            return Ok(requestDonation);
        }


        //PUT: api/RequestDonation/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateRequestDonation(int id, UpdateRequestDonationDTO updateRequestDonationDTO)
        {
            var existingRequestDonation = await _context.RequestDonations.FindAsync(id);
            if (existingRequestDonation == null)
                return NotFound();

            existingRequestDonation.Quantity = updateRequestDonationDTO.Quantity;
            await _context.SaveChangesAsync();
            return Ok(existingRequestDonation);

        }


        //DELETE: api/RequestDonation/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteRequestDonation(int id)
        {
            var existingRequestDonation = await _context.RequestDonations.FindAsync(id);
            if (existingRequestDonation == null)
                return NotFound();

            _context.RequestDonations.Remove(existingRequestDonation);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}

