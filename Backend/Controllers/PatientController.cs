using Backend.Data;
using Backend.Models;
using Backend.DTOs.PatientDTO;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;


namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PatientController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
            public PatientController(ApplicationDbContext context)
        {
            _context = context;
        }

        //GET: api/patient
        [HttpGet]
        public async Task<IActionResult> GetPatient()
        {
            var patient = await _context.Patients
                .Select(p => new ReadPatientDTO
                {
                    PatientId = p.PatientId,
                    Name = p.Name,
                    Email = p.Email,
                    BloodType = p.BloodType
                })
                .ToListAsync();
            return Ok(patient);
        }

        //GET: api/patient/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult>Getpatient(int id)
        {
            var patient = await _context.Patients
                .Where(p => p.PatientId == id)
                .Select(p => new ReadPatientDTO
                {
                    PatientId = p.PatientId,
                    Name = p.Name,
                    Email = p.Email,
                    BloodType = p.BloodType
                })
                .FirstOrDefaultAsync();
            if(patient == null)
                return NotFound();

            return Ok(patient);
        }

        //POST: api/patient
        [HttpPost]
        public async Task<IActionResult> CreatePatients(CreatePatientDTO createPatientDTO)
        {
            var patient = new Patient
            {
                Name = createPatientDTO.Name,
                Email = createPatientDTO.Email,
                PhoneNumber = createPatientDTO.PhoneNumber,
                BloodType = createPatientDTO.BloodType
            };
            _context.Patients.Add(patient);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(Getpatient), new { id = patient.PatientId }, patient);
        }

        //PUT: api/patient/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdatePatient(int id, UpdatePatientDTO updatePatientDTO)
        {
            var existingPatient = await _context.Patients.FindAsync(id);
            if (existingPatient == null)
                return NotFound();

            existingPatient.Name = updatePatientDTO.Name;
            existingPatient.Email = updatePatientDTO.Email;
            existingPatient.PhoneNumber = updatePatientDTO.PhoneNumber;
            existingPatient.BloodType = updatePatientDTO.BloodType;

            await _context.SaveChangesAsync();
            return NoContent();
        }

        //DELETE: api/patient/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult>DeletePatient(int id)
        {
            var existingPatient = await _context.Patients.FindAsync(id);
            if (existingPatient == null)
                return NotFound();

            _context.Patients.Remove(existingPatient);
            await _context.SaveChangesAsync();
            return NoContent();

        }
    }
}
