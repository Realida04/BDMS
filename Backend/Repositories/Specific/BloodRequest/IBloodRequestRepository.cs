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

        Task<IEnumerable<BloodRequest>> GetByNameAsync(string name);
        Task<IEnumerable<BloodRequest>> GetByAgeAsync(int age);
        Task<IEnumerable<BloodRequest>> GetByUrgencyAsync(string urgency);
        Task<IEnumerable<BloodRequest>> GetByPhoneAsync(string phone);
    }
}
