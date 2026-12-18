using Backend.Models;
using Backend.Repositories.Generic;

namespace Backend.Repositories.Specific.BloodStockRepository
{
    public interface IBloodStockRepository : IGenericRepository<BloodStock>
    {
        Task<IEnumerable<BloodStock>> GetByBloodStockIdAsync(int id);
        Task<IEnumerable<BloodStock>> GetByBloodGroupAsync(string bloodGroup);
        Task<IEnumerable<BloodStock>> GetByQuantityAsync(string Quantity);

    }
}
