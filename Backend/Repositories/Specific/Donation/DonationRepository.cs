using Microsoft.EntityFrameworkCore;
using Backend.Repositories.Generic;
using Backend.Data;
using Backend.Models;

namespace Backend.Repositories.Specific
{
   

        public class DonationRepository : GenericRepository<Donation>, IDonationRepository
        {
            private readonly ApplicationDbContext _context;
            public DonationRepository(ApplicationDbContext context)
                : base(context)
            {
                _context = context;
            }
            public async Task<IEnumerable<Donation>> GetByDonorIdAsync(int donorId)
            {
                return await _context.Donations
                    .Where(d => d.DonorId == donorId)
                    .ToListAsync();
            }
            public async Task<IEnumerable<Donation>> GetByHospitalIdAsync(int hospitalId)
            {
                return await _context.Donations
                    .Where(d => d.HospitalId == hospitalId)
                    .ToListAsync();
            }
            public async Task<IEnumerable<Donation>> GetByBloodTypeAsync(string bloodType)
            {
                return await _context.Donations
                    .Where(d => d.BloodType == bloodType)
                    .ToListAsync();
            }
            public async Task<IEnumerable<Donation>> GetByDateRangeAsync(DateOnly startDate, DateOnly endDate)
            {
                return await _context.Donations
                    .Where(d => d.DonationDate >= startDate && d.DonationDate <= endDate)
                    .ToListAsync();
            }
            public async Task<IEnumerable<Donation>> GetByQuantityAsync(string quantity)
            {
                return await _context.Donations
                    .Where(d => d.Quantity == quantity) 
                    .ToListAsync();
            }
        }   
    }

