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
            CreateMap<RequestDonation, UpdateRequestDonationDTO>();
            CreateMap<UpdateRequestDonationDTO, RequestDonation>();
            CreateMap<CreateRequestDonationDTO, RequestDonation>();
        }
    }
}
