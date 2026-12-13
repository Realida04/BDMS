using AutoMapper;
using Backend.Data;
using Backend.DTOs.DonorDTO;
using Backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class DonorController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;

        public DonorController(ApplicationDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        //GET: api/Donor
        [HttpGet]
        public async Task<IActionResult> GetDonor()
        {
            var donors = await _context.Donors.ToListAsync();
            var donorDto = _mapper.Map<List<Donor>>(donors);
            return Ok(donorDto);

               

        }
        //GET: api/Donor/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetDonor(int id)
        {
            var donor = await _context.Donors.FirstOrDefaultAsync(d => d.DonorId==id);
            if (donor == null)
                return NotFound();

            var donorDto = _mapper.Map<ReadDonorDTO>(donor);
            return Ok(donorDto);

             


        }

        //POST : api/Donor
        [HttpPost]
        public async Task<IActionResult> CreateDonors(CreateDonorDTO createDonorDTO)
        {
            var donor = _mapper.Map<Donor>(createDonorDTO);
            _context.Donors.Add(donor);
            await _context.SaveChangesAsync();

            var donorDto = _mapper.Map<ReadDonorDTO>(donor);
            return CreatedAtAction(
            nameof(GetDonor),
                new {id = donor.DonorId},
                donorDto
                );
        }

        //PUT: api/Donor/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateDonor(int id, UpdateDonorDTO updateDonorDTO)
        {
            var donor = await _context.Donors.FindAsync(id);
            if (donor == null)
                return NotFound();

            _mapper.Map(updateDonorDTO, donor);
            await _context.SaveChangesAsync();
            var donorDto = _mapper.Map<UpdateDonorDTO>(donor);
            return Ok(donorDto);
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



