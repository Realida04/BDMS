using Backend.Data;
using Backend.Models;
using Backend.DTOs.BloodRequestDTO;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    
        [Route("api/[controller]")]
        [ApiController]
        public class BloodRequestController : ControllerBase
        {
            private readonly ApplicationDbContext _context;
            public BloodRequestController(ApplicationDbContext context)
            {
                _context =context;
            }

        //GET: api/BloodRequest
        [HttpGet]
        public async Task<IActionResult> GetBloodRequests()
        {
            var bloodRequests = await _context.BloodRequests
                .Select(b => new ReadBloodRequestDTO
                {
                    BloodRequestId = b.BloodRequestId,
                    BloodType = b.BloodType,
                    Quantity = b.Quantity
                })
                .ToListAsync();

            return Ok(bloodRequests);
        }
        //GET : api/BloodRequest/{id}/
        [HttpGet("{id}")]
        public async Task<IActionResult> GetBloodRequest(int id)
        {
            var bloodRequest = await _context.BloodRequests
                .Where(b => b.BloodRequestId == id)
                .Select(b => new ReadBloodRequestDTO
                {
                    BloodRequestId = b.BloodRequestId,
                    BloodType = b.BloodType,
                    Quantity = b.Quantity
                })
                .FirstOrDefaultAsync();

            if (bloodRequest == null)
                return NotFound();

            return Ok(bloodRequest);
        }

        //POST: api /BloodRequest
        [HttpPost]
        public async Task<IActionResult> CreateBloodRequests(CreateBloodRequestDTO createBloodRequestDTO)
        {
            var bloodRequest = new BloodRequest
            {
                BloodType = createBloodRequestDTO.BloodType,
                Quantity = createBloodRequestDTO.Quantity
            };
            _context.BloodRequests.Add(bloodRequest);
            await _context.SaveChangesAsync();
            return Ok(bloodRequest);

        }

        //PUT: api/BloodRequest/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult>UpdateBloodRequest(int id, UpdateBloodRequestDTO updateBloodRequestdto)
        {
            var existingbloodRequest = await _context.BloodRequests.FindAsync(id);
            if (existingbloodRequest == null)
                return NotFound();


            existingbloodRequest.BloodType = updateBloodRequestdto.BloodType;
            existingbloodRequest.Quantity = updateBloodRequestdto.Quantity;
            await _context.SaveChangesAsync();
            return Ok(existingbloodRequest);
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

