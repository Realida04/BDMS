using Backend.Data;
using Backend.DTOs.DonorDTO;
using Backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DonorController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        public DonorController(ApplicationDbContext context)
        {
            _context = context;
        }

        //GET: api/Donor
        [HttpGet]
        public async Task<IActionResult> GetDonor()
        {
            var donors = await _context.Donors
                .Select(d => new ReadDonorDTO
                {
                    DonorId= d.DonorId,
                    Name=d.Name,
                    Email = d.Email,
                    PhoneNumber = d.PhoneNumber,
                    BloodType = d.BloodType,
                    
                })
                .ToListAsync();
            return Ok(donors);

        }
        //GET: api/Donor/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetDonor(int id)
        {
            var donor = await _context.Donors
                .Where(d => d.DonorId == id)
                .Select(d => new ReadDonorDTO
                {
                    DonorId = d.DonorId,
                    Name = d.Name,
                    Email = d.Email,
                    PhoneNumber = d.PhoneNumber,
                    BloodType = d.BloodType,
                   


                })
            .FirstOrDefaultAsync();

            if (donor ==null)
                return NotFound();

            return Ok(donor);


        }

        //POST : api/Donor
        [HttpPost]
        public async Task<IActionResult> CreateDonors(CreateDonorDTO createDonorDTO)
        {
            var donor = new Donor
            {
                Name = createDonorDTO.Name,
                Email = createDonorDTO.Email,
                PhoneNumber = createDonorDTO.PhoneNumber,
                BloodType = createDonorDTO.BloodType,
               
            };
            _context.Donors.Add(donor);
            await _context.SaveChangesAsync();
            return Ok(donor);

        }

        //PUT: api/Donor/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateDonor(int id, UpdateDonorDTO updateDonorDTO)
        {
            var existingDonor = await _context.Donors.FindAsync(id);
            if (existingDonor == null)
                return NotFound();

            existingDonor.Name = updateDonorDTO.Name;
            existingDonor.Email = updateDonorDTO.Email;
             existingDonor.PhoneNumber = updateDonorDTO.PhoneNumber;
            existingDonor.BloodType = updateDonorDTO.BloodType;
          
            await _context.SaveChangesAsync();
            return Ok(existingDonor);
        }

        //DELETE: api/Donor/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult>DeleteDonor(int id)
        {
            var existingDonor = await _context.Donors.FindAsync(id);
            if (existingDonor == null)
                return NotFound();

            _context.Donors.Remove(existingDonor);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}



