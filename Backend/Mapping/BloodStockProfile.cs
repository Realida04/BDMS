using AutoMapper;
using Backend.DTOs.BloodStockDTO;
using Backend.Models;

namespace Backend.Mapping
{
    public class BloodStockProfile: Profile
    {
        public BloodStockProfile()
        {
            CreateMap<BloodStock, ReadBloodStockDTO>();
            CreateMap<CreateBloodStockDTO, BloodStock>();
            CreateMap<BloodStock, CreateBloodStockDTO>();
            CreateMap<UpdateBloodStockDTO, BloodStock>();
            CreateMap<BloodStock, UpdateBloodStockDTO>();

        }
    }
}
