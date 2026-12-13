using AutoMapper;
using Backend.Data;
using Backend.DTOs.RequestDonationDTO;
using Backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class RequestDonationController : ControllerBase

    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;
        public RequestDonationController(ApplicationDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        //GET: api/RequestDonation
        [HttpGet]
        public async Task<IActionResult> GetRequestDonations()
        {
            var requestDonation = await _context.RequestDonations.ToListAsync();
            var requestDonationDto = _mapper.Map<List<ReadRequestDonationDTO>>(requestDonation);
            return Ok(requestDonationDto);


        }

        //GET: api/RequestDonation/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetRequestDonation(int id)
        {
            var requestDonation = await _context.RequestDonations.FirstOrDefaultAsync(r => r.RequestDonationId == id);
            if (requestDonation == null)
                return NotFound();

            var requestDonationDto = _mapper.Map<ReadRequestDonationDTO>(requestDonation);
            return Ok(requestDonationDto);
               
        }

        //POST: api/RequestDonation
        [HttpPost]
        public async Task<IActionResult> CreateRequestDonation( CreateRequestDonationDTO createRequestDonationDTO)
        {
            var requestDonation = _mapper.Map<RequestDonation>(createRequestDonationDTO);
            _context.RequestDonations.Add(requestDonation);
            await _context.SaveChangesAsync();
            var requestDonationDto = _mapper.Map<ReadRequestDonationDTO>(requestDonation);
            return CreatedAtAction(
                nameof(GetRequestDonation),
                new { id = requestDonation.RequestDonationId },
                requestDonationDto
            );
        }


        //PUT: api/RequestDonation/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateRequestDonation(int id, UpdateRequestDonationDTO updateRequestDonationDTO)
        {
            var requestDonation = await _context.RequestDonations.FindAsync(id);
            if (requestDonation == null)
                return NotFound();

            _mapper.Map(updateRequestDonationDTO, requestDonation);
            await _context.SaveChangesAsync();
            var requestDonationDto = _mapper.Map<UpdateRequestDonationDTO>(requestDonation);
            return Ok(requestDonationDto);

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

