using AutoMapper;

using Backend.DTOs.Donation;
using Backend.DTOs.DonationDTO;

namespace Backend.Mapping
{
    public class DonationProfile: Profile
    {
        public DonationProfile()
        {
            CreateMap<DonationProfile, ReadDonationDTO>();
            CreateMap<CreateDonationDTO, DonationProfile>();
            CreateMap<UpdateDonationDTO, DonationProfile>();
        }
    }
}
