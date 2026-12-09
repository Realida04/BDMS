using Backend.Models;
using Backend.Data;
using Backend.Repositories.Generic;
using Microsoft.EntityFrameworkCore;
namespace Backend.Repositories.Specific
{
    public class HospitalRepository : GenericRepository<Hospital>, IHospitalRepository
    {
        private readonly ApplicationDbContext _context;
        public HospitalRepository(ApplicationDbContext context)
            : base(context)
        {
            _context = context;

        }

        public async Task<IEnumerable<Hospital>> GetByNameAsync(string name)
        {
            return await _context.Hospitals
                .Where(h => h.Name == name)
                .ToListAsync();
        }
        public async Task<IEnumerable<Hospital>> GetByAddressAsync(string address)
        {
            return await _context.Hospitals
                .Where(h => h.Address == address)
                .ToListAsync();
        }
        public async Task<IEnumerable<Hospital>> GetByPhoneNumberAsync(string phoneNumber)
        {
            return await _context.Hospitals
                .Where(h => h.PhoneNumber == phoneNumber)
                .ToListAsync();
        }
        public async Task<IEnumerable<Hospital>> GetByBloodRequestIdAsync(int bloodRequestId)
        {
            return await _context.Hospitals
                .Where(h => h.BloodRequests.Any(br => br.BloodRequestId == bloodRequestId))
                .ToListAsync();
        }
        public async Task<IEnumerable<Hospital>> GetByDonationIdAsync(int donationId)
        {
            return await _context.Hospitals
                .Where(h => h.Donations.Any(d => d.DonationId == donationId))
                .ToListAsync();
        }
        public async Task<IEnumerable<Hospital>> GetByBloodRequestStatusAsync(string status)
        {
            return await _context.Hospitals
                .Where(h => h.BloodRequests.Any(br => br.RequestStatus == status))
                .ToListAsync();
        }
    }
}