using AutoMapper;
using Backend.Data;
using Backend.DTOs.PatientDTO;
using Backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class PatientController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;

        public PatientController(ApplicationDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        // GET: api/Patient/me  (logged-in patient's own profile)
        [HttpGet("me")]
        public async Task<IActionResult> GetMyProfile()
        {
            var patientIdClaim = User.FindFirst("PatientId")?.Value;
            if (!int.TryParse(patientIdClaim, out var patientId))
                return NotFound("No patient profile is linked to this account.");

            var patient = await _context.Patients
                .FirstOrDefaultAsync(p => p.PatientId == patientId);

            if (patient == null)
                return NotFound("Patient profile not found.");

            return Ok(_mapper.Map<ReadPatientDTO>(patient));
        }

        // GET: api/Patient  (admin)
        [HttpGet]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetPatients()
        {
            var patients = await _context.Patients.ToListAsync();
            return Ok(_mapper.Map<List<ReadPatientDTO>>(patients));
        }

        // GET: api/Patient/{id}  (admin)
        [HttpGet("{id:int}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetPatientById(int id)
        {
            var patient = await _context.Patients
                .FirstOrDefaultAsync(p => p.PatientId == id);

            if (patient == null)
                return NotFound();

            return Ok(_mapper.Map<ReadPatientDTO>(patient));
        }

        // POST: api/Patient
        [HttpPost]
        public async Task<IActionResult> CreatePatient(CreatePatientDTO createPatientDTO)
        {
            var patient = _mapper.Map<Patient>(createPatientDTO);
            _context.Patients.Add(patient);
            await _context.SaveChangesAsync();

            var patientDto = _mapper.Map<ReadPatientDTO>(patient);
            return CreatedAtAction(nameof(GetPatientById), new { id = patient.PatientId }, patientDto);
        }

        // PUT: api/Patient/{id}  (admin)
        [HttpPut("{id:int}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdatePatient(int id, UpdatePatientDTO updatePatientDTO)
        {
            var patient = await _context.Patients.FindAsync(id);
            if (patient == null)
                return NotFound();

            _mapper.Map(updatePatientDTO, patient);
            await _context.SaveChangesAsync();

            return Ok(_mapper.Map<ReadPatientDTO>(patient));
        }

        // DELETE: api/Patient/{id}  (admin)
        [HttpDelete("{id:int}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeletePatient(int id)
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