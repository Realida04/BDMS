using Backend.Data;
using Backend.DTOs.HospitalDTO;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class HospitalController : Controller
    {
        private readonly ApplicationDbContext _context;
        public HospitalController(ApplicationDbContext context)
        {
            _context = context;
        }

        //GET: api/Hospital
        [HttpGet]
        public async Task<IActionResult> GetHospital()
        {
            var hospitals = await _context.Hospitals
                .Select(h => new ReadHospitalDTO
                {
                    HospitalId = h.HospitalId,
                    Name = h.Name,
                    Address = h.Address,
                    PhoneNumber = h.PhoneNumber
                })
                .ToListAsync();
            return Ok(hospitals);

        }

        //GET: api/Hospital/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetHospital(int id)
        {
            var hospital = await _context.Hospitals
                .Where(h => h.HospitalId == id)
                .Select(h => new ReadHospitalDTO

                {
                    HospitalId = h.HospitalId,
                    Name = h.Name,
                    Address = h.Address,
                    PhoneNumber = h.PhoneNumber
                })
                .FirstOrDefaultAsync();
            if (hospital == null)
                return NotFound();

            return Ok(hospital);
        }

        //POST: api/Hospital
        [HttpPost]
        public async Task<IActionResult> CreateHospitals(CreateHospitalDTO createHospitalDTO)
        {
            var hospital = new Models.Hospital
            {
                Name = createHospitalDTO.Name,
                Address = createHospitalDTO.Address,
                PhoneNumber = createHospitalDTO.PhoneNumber,
            };
            _context.Hospitals.Add(hospital);
            await _context.SaveChangesAsync();
            return Ok(hospital);
        }

        //PUT: api/Hospital/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult>UpdateHospital(int id, UpdateHospitalDTO updateHospitalDTO )
        {
            var existingHospital = await _context.Hospitals.FindAsync(id);
            if (existingHospital == null)
                return NotFound();
            existingHospital.Name = updateHospitalDTO.Name;
            existingHospital.Address = updateHospitalDTO.Address;           
            existingHospital.PhoneNumber = updateHospitalDTO.PhoneNumber;

            await _context.SaveChangesAsync();
            return Ok(existingHospital);

        }
        //DELETE: api/Hospital/{id}
        [HttpDelete("{id}")]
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

