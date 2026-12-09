using Microsoft.EntityFrameworkCore;
using Backend.Data;
using Backend.Models;
using Backend.Repositories.Generic;
namespace Backend.Repositories.Specific
{
    public class PatientRepository: GenericRepository<Patient>, IPatientRepository
    {
        private readonly ApplicationDbContext _context;
        public PatientRepository(ApplicationDbContext context) : base(context)
        {
            _context = context;
        }
        public async Task<IEnumerable<Patient>> GetByNameAsync(string name)
        {
            return await _context.Patients
                .Where(p => p.Name.Contains(name))
                .ToListAsync();
        }
        public async Task<IEnumerable<Patient>> GetByBloodTypeAsync(string bloodType)
        {
            return await _context.Patients
                .Where(p => p.BloodType == bloodType)
                .ToListAsync();
        }
        public async Task<IEnumerable<Patient>> GetByPhoneNumberAsync(string phoneNumber)
        {
            return await _context.Patients
                .Where(p => p.PhoneNumber == phoneNumber)
                .ToListAsync();
        }
       
        public async Task<IEnumerable<Patient>> GetByEmailAsync(string email)
        {
            return await _context.Patients
                .Where(p => p.Email == email)
                .ToListAsync();
        }

    }
}
