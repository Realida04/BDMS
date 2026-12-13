using AutoMapper;
using Backend.DTOs.BloodRequestDTO;
using Backend.Models;

namespace Backend.Mapping
{
    public class BloodRequestProfile : Profile
    {
        public BloodRequestProfile()
        {
            CreateMap<BloodRequest, ReadBloodRequestDTO>();
            CreateMap<BloodRequest, UpdateBloodRequestDTO>();
            CreateMap<CreateBloodRequestDTO, BloodRequest>();
            CreateMap<UpdateBloodRequestDTO, BloodRequest>();
        }
    }
}
