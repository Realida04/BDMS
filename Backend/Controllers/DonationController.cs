using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Backend.Models;
using Backend.Data;
namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DonationController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        public DonationController(ApplicationDbContext context)
        {
            _context = context;
        }

        //GET: api/Donation
        [HttpGet]
        public async Task<IActionResult> GetDonation()
        {
            var donations = await _context.Donations.ToListAsync();
            return Ok(donations);

        }

        //GET: api/Donation/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult>GetDonation(int id)
        {
            var donation = await _context.Donations.FindAsync(id);
            if (donation == null)
                return NotFound();
            return Ok(donation);
        }

        //POST: api/Donation
        [HttpPost]
        public async Task<IActionResult>CreateDonation(Donation donation)
        {
            _context.Donations.Add(donation);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetDonation),
                new { id = donation.DonationId },
                donation);
        }

        //PUT: api/Donation
        [HttpPut]
        public async Task<IActionResult> UpdateDonation(int id, Donation donation)
        {
            var existingDonation = await _context.Donations.FindAsync(id);
                if (existingDonation == null)
                return NotFound();

            existingDonation.BloodType = donation.BloodType;
            existingDonation.DonationDate = donation.DonationDate;
            existingDonation.Quantity = donation.Quantity;
            await _context.SaveChangesAsync();
            return Ok(existingDonation);
        }

        //DELETE: api/Donation/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult>DeleteDonor(int id)
        {
            var existingDonation = await _context.Donations.FindAsync(id);
            if (existingDonation == null)
                return NotFound();
            _context.Donations.Remove(existingDonation);
            await _context.SaveChangesAsync();
            return NoContent(); ;
        }

    }
}


//using AutoMapper;
//using Microsoft.AspNetCore.Mvc;
//using Microsoft.EntityFrameworkCore;
//using WebApp.DTO.ImageDTO;
//using WebApp.DTO.PageDTO;
//using WebApp.Models;

//[Route("api/[controller]")]
//[ApiController]
//public class PagesController : ControllerBase
//{
//    private readonly webAppContext _context;
//    private readonly IMapper _mapper;

//    public PagesController(webAppContext context, IMapper mapper)
//    {
//        _context = context;
//        _mapper = mapper;
//    }

//    // GET: api/pages

//    [HttpGet]
//    public async Task<IActionResult> GetPages()
//    {
//        var pages = await _context.Pages.ToListAsync();

//        var result = _mapper.Map<List<pageReadDTO>>(pages);

//        return Ok(result);
//    }


//    // GET: api/pages/{id}

//    [HttpGet("{id}")]
//    public async Task<IActionResult> GetPage(int id)
//    {
//        var page = await _context.Pages.FindAsync(id);

//        if (page == null)
//            return NotFound();

//        var result = _mapper.Map<pageReadDTO>(page);

//        return Ok(result);
//    }


//    // POST: api/pages

//    [HttpPost]
//    public async Task<IActionResult> CreatePage(PageCreateDTO dto)
//    {
//        var page = new Page
//        {
//            Title = dto.Title,
//            Description = dto.Description
//        };

//        _context.Pages.Add(page);
//        await _context.SaveChangesAsync();

//        return Ok(page);
//    }

//    // PUT: api/pages/{id}

//    [HttpPut("{id}")]
//    public async Task<IActionResult> UpdatePage(int id, PageUpdateDTO dto)
//    {
//        var page = await _context.Pages.FindAsync(id);

//        if (page == null)
//            return NotFound();

//        _mapper.Map(dto, page);

//        await _context.SaveChangesAsync();

//        var result = _mapper.Map<pageReadDTO>(page);

//        return Ok(result);
//    }

//    // =========================
//    // DELETE: api/pages/{id}
//    // =========================
//    [HttpDelete("{id}")]
//    public async Task<IActionResult> DeletePage(int id)
//    {
//        var page = await _context.Pages.FindAsync(id);

//        if (page == null)
//            return NotFound();

//        _context.Pages.Remove(page);
//        await _context.SaveChangesAsync();

//        return Ok(new { message = "Deleted successfully" });
//    }
//}