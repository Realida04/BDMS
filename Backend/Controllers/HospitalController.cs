using AutoMapper;
using Backend.Data;
using Backend.DTOs.HospitalDTO;
using Backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    //[Authorize(Roles = "Admin")]
    [Route("api/[controller]")]
    [ApiController]
    public class HospitalController : Controller
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;
        public HospitalController(ApplicationDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        //GET: api/Hospital
        [HttpGet]
        public async Task<IActionResult> GetHospital()
        {
            var hospitals = await _context.Hospitals.ToListAsync();
            var hospitalDto = _mapper.Map<List<ReadHospitalDTO>>(hospitals);
            return Ok(hospitalDto);
                
        }

        //GET: api/Hospital/(id)
        [HttpGet("{id}")]
        public async Task<IActionResult> GetHospital(int id)
        {
            var hospital = await _context.Hospitals.FirstOrDefaultAsync(d => d.HospitalId == id);
            if (hospital == null)
                return NotFound();

            var hospitaldto = _mapper.Map<ReadHospitalDTO>(hospital);
            return Ok(hospitaldto);
        }


        //POST: api/Hospital
        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CreateHospital(
    CreateHospitalDTO createHospitalDTO)
        {
            var hospital = _mapper.Map<Hospital>(createHospitalDTO);

            _context.Hospitals.Add(hospital);

            await _context.SaveChangesAsync();

            var resultDTO = _mapper.Map<ReadHospitalDTO>(hospital);

            return CreatedAtAction(
                nameof(GetHospital),
                new { id = hospital.HospitalId },
                resultDTO
            );
        }

        //PUT: api/Hospital/{id}
        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult>UpdateHospital(int id, UpdateHospitalDTO updateHospitalDTO )
        {
            var hospital = await _context.Hospitals.FindAsync(id);
            if (hospital == null)
                return NotFound();

            _mapper.Map(updateHospitalDTO, hospital);
            await _context.SaveChangesAsync();
            var hospitalDto = _mapper.Map<UpdateHospitalDTO>(hospital);
            return Ok(hospitalDto);


        }
        //DELETE: api/Hospital/{id}
        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteHospital(int id)

        {
            var existingHospital = await _context.Hospitals.FindAsync(id);
            if(existingHospital == null)
                return NotFound();
            _context.Hospitals.Remove(existingHospital);
            await _context.SaveChangesAsync();
            return NoContent();
        }

    }
}

