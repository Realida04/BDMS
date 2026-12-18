using AutoMapper;
using Backend.Data;
using Backend.DTOs.BloodStockDTO;
using Backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Identity.Client;

namespace Backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BloodStockController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;


        public BloodStockController(ApplicationDbContext context, IMapper mapper)
        {
            _mapper = mapper;
            _context= context;
        }

        [HttpGet]
        //GET: /api/bloodStock/
        public async Task<IActionResult> GetBloodStock()
        {
            var bloodstock = await _context.BloodStocks.ToListAsync();
            var bloodStockDto = _mapper.Map<List<ReadBloodStockDTO>>(bloodstock);
            return Ok(bloodStockDto);


        }
        [HttpGet("{id}")]
        //Get : api/bloodStock/{id}
        public async Task<IActionResult> GetBloodStock(int id)
        {
            var bloodStock = await _context.BloodStocks.FirstOrDefaultAsync(b => b.BloodStockId == id);
            if (bloodStock == null)
                return NotFound();
            var bloodStockDto = _mapper.Map<ReadBloodStockDTO>(bloodStock);
            return Ok(bloodStockDto);
        }

        [HttpPut("{id}")]
        //PUT : api/bloodStock/{id}
        public async Task<IActionResult> UpdateBloodStock(int id, UpdateBloodStockDTO updateBloodStockDTO)
        {
            var bloodStock = await _context.BloodStocks.FindAsync(id);
            if (bloodStock == null)
            {
                return NotFound();
            }
            _mapper.Map(updateBloodStockDTO, bloodStock);
                await _context.SaveChangesAsync();

            var bloodStockDto = _mapper.Map<UpdateBloodStockDTO>(bloodStock);
            return Ok(bloodStockDto);
        }

        //POST: /api/bloodStock
        [HttpPost]
        public async Task<IActionResult>CreateBloodStock(CreateBloodStockDTO createBloodStockDto)
        {
            var bloodStock = _mapper.Map<BloodStock>(createBloodStockDto);
            _context.BloodStocks.Add(bloodStock);
            await _context.SaveChangesAsync();
            var bloodStockDto = _mapper.Map<CreateBloodStockDTO>(bloodStock);
            return CreatedAtAction(
                 nameof(GetBloodStock),
                 new { id = bloodStock.BloodStockId },
                 bloodStockDto
                 );


        }

        [HttpDelete("{id}")]
        //DELETE : /api/bloodStock/{id}
        public async Task<IActionResult> DeleteBloodStock(int id)
        {
            var bloodStock = await _context.BloodStocks.FindAsync(id);
            if (bloodStock == null)
                return NotFound();
            _context.BloodStocks.Remove(bloodStock);
            await _context.SaveChangesAsync();
            return NoContent();
            
        }
    }


}