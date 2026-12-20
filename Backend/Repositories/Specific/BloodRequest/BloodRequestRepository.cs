

using Backend.Data;
using Backend.Models;
using Backend.Repositories.Generic;
using Microsoft.EntityFrameworkCore;

namespace Backend.Repositories.Specific
{
    public class BloodRequestRepository
        : GenericRepository<BloodRequest>, IBloodRequestRepository
    {
        private readonly ApplicationDbContext _context;

        public BloodRequestRepository(ApplicationDbContext context)
            : base(context)
        {
            _context = context;
        }

        // Get requests by patient ID
        public async Task<IEnumerable<BloodRequest>>
            GetByPatientIdAsync(int patientId)
        {
            return await _context.BloodRequests
                .Where(b => b.PatientId == patientId)
                .ToListAsync();
        }

        // Get requests by hospital ID
        public async Task<IEnumerable<BloodRequest>>
            GetByHospitalIdAsync(int hospitalId)
        {
            return await _context.BloodRequests
                .Where(b => b.HospitalId == hospitalId)
                .ToListAsync();
        }

        // Get requests by status
        public async Task<IEnumerable<BloodRequest>>
            GetByStatusAsync(string status)
        {
            return await _context.BloodRequests
                .Where(b => b.RequestStatus == status)
                .ToListAsync();
        }

        public async Task<IEnumerable<BloodRequest>>
            GetByNameAsync(string name)
        {
            return await _context.BloodRequests
                .Where(b => b.Name == name)
                .ToListAsync();
        }
        public async Task<IEnumerable<BloodRequest>>
            GetByAgeAsync(int age)
        {
            return await _context.BloodRequests
                .Where(b => b.Age == age)
                .ToListAsync();
        }
        public async Task<IEnumerable<BloodRequest>>
            GetByUrgencyAsync(string urgency)
        {
            return await _context.BloodRequests
                .Where(b => b.Urgency == urgency)
                .ToListAsync();
        }
        public async Task<IEnumerable<BloodRequest>>
            GetByPhoneAsync(string phone)
        {
            return await _context.BloodRequests
                .Where(b => b.Phone == phone)
                .ToListAsync();
        }








        // Get complete request details
        public async Task<BloodRequest?>
            GetRequestDetailsAsync(int id)
        {
            return await _context.BloodRequests
                .Include(b => b.Patient)
                .Include(b => b.Hospital)
                .Include(b => b.RequestDonations)
                .FirstOrDefaultAsync(b => b.BloodRequestId == id);
        }

        public Task<IEnumerable<BloodRequest>> GetByBloodTypeAsync(string bloodType)
        {
            throw new NotImplementedException();
        }
    }
}
