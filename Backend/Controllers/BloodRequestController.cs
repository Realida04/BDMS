using Backend.Data;
using Backend.Models;
using Backend.DTOs.BloodRequestDTO;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AutoMapper;
using Microsoft.AspNetCore.Authorization;

namespace Backend.Controllers
{
    //[Authorize]
        [Route("api/[controller]")]
        [ApiController]
        public class BloodRequestController : ControllerBase
        {
            private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;
            public BloodRequestController(ApplicationDbContext context, IMapper mapper)
            {
                _context =context;
            _mapper = mapper;
            }

        //GET: api/BloodRequest
        [HttpGet]
        public async Task<IActionResult> GetBloodRequests()
        {
            var bloodRequests = await _context.BloodRequests.ToListAsync();
            var bloodRequestDto = _mapper.Map<List<ReadBloodRequestDTO>>(bloodRequests);
            return Ok(bloodRequestDto);

                
        }
        //GET : api/BloodRequest/{id}/
        [HttpGet("{id}")]
        public async Task<IActionResult> GetBloodRequest(int id)
        {
            var bloodRequest = await _context.BloodRequests.FirstOrDefaultAsync(b=>b.BloodRequestId== id);
            if (bloodRequest == null)
                return NotFound();

            var bloodRequestDto = _mapper.Map<ReadBloodRequestDTO>(bloodRequest);
            return Ok(bloodRequestDto);
                
        }

        //POST: api /BloodRequest
        [HttpPost]
        public async Task<IActionResult> CreateBloodRequests(CreateBloodRequestDTO createBloodRequestDTO)
        {
            var bloodRequest = _mapper.Map<BloodRequest>(createBloodRequestDTO);
            _context.BloodRequests.Add(bloodRequest);
            await _context.SaveChangesAsync();
            var bloodRequestDto = _mapper.Map<ReadBloodRequestDTO>(bloodRequest);
            return CreatedAtAction(
                nameof(GetBloodRequest),
                new { id = bloodRequest.BloodRequestId },
                bloodRequestDto
                );
        }

        //PUT: api/BloodRequest/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult>UpdateBloodRequest(int id, UpdateBloodRequestDTO updateBloodRequestdto)
        {
            var bloodRequest = await _context.BloodRequests.FindAsync(id);
            if (bloodRequest == null)
                return NotFound();

            _mapper.Map(updateBloodRequestdto, bloodRequest);
            await _context.SaveChangesAsync();
            var bloodRequestDto = _mapper.Map<UpdateBloodRequestDTO>(bloodRequest);
            return Ok(bloodRequestDto);
        }

        //DELETE: api/BloodRequest/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult>DeleteBloodRequest(int id)
        {
            var existingbloodRequest = await _context.BloodRequests.FindAsync(id);
            if (existingbloodRequest == null)
                return NotFound();
            _context.BloodRequests.Remove(existingbloodRequest);
            await _context.SaveChangesAsync();
            return NoContent();
        }


    }
}

