using AutoMapper;
using Backend.Models;
using Backend.DTOs.Donation;
using Backend.DTOs.DonationDTO;

namespace Backend.Mapping
{
    public class DonationProfile: Profile
    {
        public DonationProfile()
        {
            CreateMap<Donation, ReadDonationDTO>();
            CreateMap<Donation, UpdateDonationDTO>();
            CreateMap<CreateDonationDTO, Donation>();
            CreateMap<UpdateDonationDTO, Donation>();
        }
    }
}
