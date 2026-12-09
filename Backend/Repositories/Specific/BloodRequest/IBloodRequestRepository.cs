using Backend.Models;
using Backend.Repositories.Generic;

namespace Backend.Repositories.Specific
{
    public interface IBloodRequestRepository : IGenericRepository<BloodRequest>
    {
        Task<IEnumerable<BloodRequest>> GetByPatientIdAsync(int patientId);

        Task<IEnumerable<BloodRequest>> GetByHospitalIdAsync(int hospitalId);
        Task<IEnumerable<BloodRequest>> GetByBloodTypeAsync(string bloodType);
        Task<IEnumerable<BloodRequest>> GetByStatusAsync(string status);
    }
}
