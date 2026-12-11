using AutoMapper;
using Backend.DTOs.HospitalDTO;
using Backend.Models;

namespace Backend.Mapping
{
    public class HospitalProfile: Profile
    {
        public HospitalProfile()
        {
            CreateMap<Hospital, ReadHospitalDTO>();
            CreateMap<CreateHospitalDTO, Hospital>();
            CreateMap<UpdateHospitalDTO, Hospital>();
        }
    }
}
