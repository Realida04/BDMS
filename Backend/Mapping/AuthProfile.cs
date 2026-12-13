using AutoMapper;
using Backend.Models;
using Backend.DTOs.UserDTO;

namespace Backend.Mapping
{
    public class AuthProfile : Profile
    {
        public AuthProfile()
        {
            
            CreateMap<RegisterDTO, User>()
                .ForMember(dest => dest.PasswordHash,
                    opt => opt.Ignore())
                .ForMember(dest => dest.UserId,
                    opt => opt.Ignore());

           
            CreateMap<User, ReadUserDTO>();
        }
    }
}