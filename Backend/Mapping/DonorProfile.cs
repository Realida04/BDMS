using AutoMapper;
using Backend.DTOs.DonorDTO;
using Backend.Models;

public class DonorProfile : Profile
{
    public DonorProfile()
    {
        CreateMap<Donor, ReadDonorDTO>();
        CreateMap<Donor, UpdateDonorDTO>();
        CreateMap<CreateDonorDTO, Donor>();
        CreateMap<UpdateDonorDTO, Donor>();
    }
}
