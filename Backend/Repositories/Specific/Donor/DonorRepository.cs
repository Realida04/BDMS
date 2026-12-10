using Backend.Data;
using Backend.Models;
using Backend.Repositories.Generic;
using Microsoft.EntityFrameworkCore;
namespace Backend.Repositories.Specific
{
    public class DonorRepository : GenericRepository<Donor>, IDonorRepository
    {
        private readonly ApplicationDbContext _context;
        public DonorRepository(ApplicationDbContext context): base(context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Donor>>GetByBloodTypeAsync(string bloodType)
        {
            return await _context.Donors.Where(d=>d.BloodType == bloodType)
                .ToListAsync();
        }

        //public async Task<IEnumerable<Donor>> GetByLastDonationDateAsync(DateOnly lastDonationDate)
        //{
        //    return await _context.Donors.Where(d=>d.LastDonationDate == lastDonationDate)
        //        .ToListAsync();
        //}
        public async Task<IEnumerable<Donor>> GetByEmailAsync(string email)
        {
            return await _context.Donors.Where(d => d.Email == email)
                .ToListAsync();
        }

        public async Task<IEnumerable<Donor>> GetByPhoneNumberAsync(string phoneNumber)
        {
            return await _context.Donors.Where(d => d.PhoneNumber == phoneNumber)
                .ToListAsync();
        }

        
    }

}
