using Backend.Models;
using Backend.Repositories.Generic;

namespace Backend.Repositories.Specific
{
    public interface IDonorRepository: IGenericRepository<Donor>
    {
        Task<IEnumerable<Donor>> GetByBloodTypeAsync(string bloodType);

        Task<IEnumerable<Donor>> GetByEmailAsync(string email);

        Task<IEnumerable<Donor>> GetByPhoneNumberAsync(string phoneNumber);

        Task<IEnumerable<Donor>> GetByAgeAsync(int age);
        Task<IEnumerable<Donor>> GetByAddressAsync(string address);
        Task<IEnumerable<Donor>> GetByGenderAsync(string gender);

       



    }
}
