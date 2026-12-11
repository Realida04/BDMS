using AutoMapper;
using Backend.DTOs.PatientDTO;
using Backend.Models;

namespace Backend.Mapping
{
    public class PatientProfile: Profile
    {
        public PatientProfile()
        {
            CreateMap<Patient, ReadPatientDTO>();
            CreateMap<UpdatePatientDTO, Patient>();
            CreateMap<CreatePatientDTO, Patient>();
        }

    }
}
