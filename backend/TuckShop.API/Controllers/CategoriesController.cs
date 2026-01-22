using Microsoft.AspNetCore.Mvc;
using TuckShop.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace TuckShop.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CategoriesController : ControllerBase
    {
        private readonly TuckShopDbContext _context;

        public CategoriesController(TuckShopDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _context.Categories.ToListAsync());
        }
    }
}
