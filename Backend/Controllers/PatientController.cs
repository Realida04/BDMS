using Backend.Data;
using Backend.Models;
using Backend.DTOs.PatientDTO;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AutoMapper;
using Microsoft.AspNetCore.Authorization;



namespace Backend.Controllers
{
   
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "User")]
    public class PatientController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;
            public PatientController(ApplicationDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        //GET: api/patient
        [HttpGet]
        public async Task<IActionResult> GetPatient()
        {
            var patient = await _context.Patients.ToListAsync();
            var patientDto = _mapper.Map<List<ReadPatientDTO>>(patient);
            return Ok(patientDto);
                
        }

        //GET: api/patient/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult>Getpatient(int id)
        {
            var patient = await _context.Patients.FirstOrDefaultAsync(p => p.PatientId== id);

            if (patient == null)
                return NotFound();
            var patientDto = _mapper.Map<ReadPatientDTO>(patient);
            return Ok(patientDto);

                
        }

        //POST: api/patient
        [HttpPost]
        public async Task<IActionResult> CreatePatients(CreatePatientDTO createPatientDTO)
        {
            var patient = _mapper.Map<Patient>(createPatientDTO);
            _context.Patients.Add(patient);
            await _context.SaveChangesAsync();
            var patientDto = _mapper.Map<ReadPatientDTO>(patient);
            
            return CreatedAtAction(nameof(Getpatient), new { id = patient.PatientId }, patientDto);
        }

        //PUT: api/patient/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdatePatient(int id, UpdatePatientDTO updatePatientDTO)
        {
            var patient = await _context.Patients.FindAsync(id);
            if (patient == null)
                return NotFound();

            _mapper.Map(updatePatientDTO, patient);
            await _context.SaveChangesAsync();
            var patientDto = _mapper.Map<UpdatePatientDTO>(patient);
            return Ok(patientDto);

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
