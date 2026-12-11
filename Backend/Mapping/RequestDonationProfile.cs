using AutoMapper;

using Backend.DTOs.RequestDonationDTO;
using Backend.Models;

namespace Backend.Mapping
{
    public class RequestDonationProfile : Profile
    {
        public RequestDonationProfile()
        {
            CreateMap<RequestDonation, ReadRequestDonationDTO>();
            CreateMap<UpdateRequestDonationDTO, RequestDonation>();
            CreateMap<CreateRequestDonationDTO, RequestDonation>();
        }
    }
}
