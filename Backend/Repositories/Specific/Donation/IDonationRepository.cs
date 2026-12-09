
using Backend.Models;
using Backend.Repositories.Generic;

namespace Backend.Repositories.Specific
{
    public interface IDonationRepository: IGenericRepository<Donation>
    {
        Task<IEnumerable<Donation>> GetByDonorIdAsync(int donorId);
        Task<IEnumerable<Donation>> GetByHospitalIdAsync(int hospitalId);
        Task<IEnumerable<Donation>> GetByBloodTypeAsync(string bloodType);
        Task<IEnumerable<Donation>> GetByDateRangeAsync(DateOnly startDate, DateOnly endDate);
        Task<IEnumerable<Donation>> GetByQuantityAsync(string quantity);
    }
}
