
using Backend.Models;
using Backend.Repositories.Generic;
namespace Backend.Repositories.Specific
{
    public interface IPatientRepository: IGenericRepository<Patient>
    {
        Task<IEnumerable<Patient>> GetByNameAsync(string name);
        Task<IEnumerable<Patient>> GetByBloodTypeAsync(string bloodType);
        Task<IEnumerable<Patient>> GetByPhoneNumberAsync(string phoneNumber);
        Task<IEnumerable<Patient>> GetByEmailAsync(string email);
        
       
    }
}
