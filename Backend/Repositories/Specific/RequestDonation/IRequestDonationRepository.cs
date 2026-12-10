using Backend.Repositories.Generic;
using Backend.Models;

namespace Backend.Repositories.Specific
{
    public interface IRequestDonationRepository : IGenericRepository<RequestDonation>
    { 
        Task<IEnumerable<RequestDonation>> GetByRequestDonationIdAsync(int requestDonationId);
        Task<IEnumerable<RequestDonation>> GetByDonorIdAsync(int donorId);

        Task<IEnumerable<RequestDonation>> GetByQuantityAsync(string quantity);

        
    }
}
