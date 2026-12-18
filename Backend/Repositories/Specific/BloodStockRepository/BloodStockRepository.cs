using Backend.Data;
using Backend.Models;
using Backend.Repositories.Generic;
using Microsoft.EntityFrameworkCore;

namespace Backend.Repositories.Specific.BloodStockRepository
{
    public class BloodStockRepository : GenericRepository<BloodStock>, IBloodStockRepository
    {
        private readonly ApplicationDbContext _context;

        public BloodStockRepository(ApplicationDbContext context) : base(context)
        {
            _context = context;
        }


        public async Task<IEnumerable<BloodStock>>
          GetByBloodStockIdAsync(int bloodStockId)
        {
            return await _context.BloodStocks
                .Where(b => b.BloodStockId == bloodStockId)
                .ToListAsync();
        }

        public async Task<IEnumerable<BloodStock>>
            GetByBloodGroupAsync(string bloodGroup)
        {
            return await _context.BloodStocks
                .Where(b => b.BloodGroup == bloodGroup)
                .ToListAsync();
        }

        public async Task<IEnumerable<BloodStock>>
            GetByQuantityAsync(string quantiy)
        {
            return await _context.BloodStocks
                .Where(b => b.Quantity == quantiy)
                .ToListAsync();
        }
        public Task<IEnumerable<BloodRequest>> GetByBloodTypeAsync(string bloodType)
        {
            throw new NotImplementedException();
        }

    }
}
