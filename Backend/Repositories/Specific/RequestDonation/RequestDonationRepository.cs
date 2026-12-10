using Backend.Repositories.Generic;
using Backend.Models;
using Microsoft.EntityFrameworkCore;
using Backend.Data;
namespace Backend.Repositories.Specific
{
    public class RequestDonationRepository : GenericRepository<RequestDonation>, IRequestDonationRepository
    {
        private readonly ApplicationDbContext _context;
        public RequestDonationRepository(ApplicationDbContext context) : base(context)
        {
            _context = context;
        }
        public async Task<IEnumerable<RequestDonation>> GetByRequestDonationIdAsync(int requestDonationId)
        {
            return await _context.RequestDonations.Where(r => r.RequestDonationId == requestDonationId).ToListAsync();
        }
        public async Task<IEnumerable<RequestDonation>> GetByDonorIdAsync(int donorId)
        {
            return await _context.RequestDonations.Where(r => r.DonationId == donorId).ToListAsync();
        }
        public async Task<IEnumerable<RequestDonation>> GetByQuantityAsync(string quantity)
        {
            return await _context.RequestDonations.Where(r => r.Quantity.ToString() == quantity).ToListAsync();
        }

    }
}
