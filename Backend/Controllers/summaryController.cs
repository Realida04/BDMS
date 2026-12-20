using Backend.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class summaryController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
    
    public summaryController(ApplicationDbContext context)
        {
            _context = context;

        }


        [HttpGet("summary")]
        public async Task<IActionResult> GetSummary()
        {
            var totalDonors = await _context.Donors.CountAsync();
            var totalBloodRequest = await _context.BloodRequests.CountAsync();
            var totalBloodReceived = await _context.BloodStocks.CountAsync();
            var totalPatient = await _context.Patients.CountAsync();

            return Ok(new
            {
                totalDonors,
                totalBloodRequest,
                totalBloodReceived,
                totalPatient,

            });


        }


    }
}