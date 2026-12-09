
using Backend.Models;
using Backend.Repositories.Generic;

namespace Backend.Repositories.Specific
{
    public interface IHospitalRepository : IGenericRepository<Hospital>
    {
        Task<IEnumerable<Hospital>> GetByNameAsync(string name);
        Task<IEnumerable<Hospital>> GetByAddressAsync(string address);
        Task<IEnumerable<Hospital>> GetByPhoneNumberAsync(string phoneNumber);
        Task<IEnumerable<Hospital>> GetByBloodRequestIdAsync(int bloodRequestId);
        Task<IEnumerable<Hospital>> GetByDonationIdAsync(int donationId);
        Task<IEnumerable<Hospital>> GetByBloodRequestStatusAsync(string status);
    }
}
