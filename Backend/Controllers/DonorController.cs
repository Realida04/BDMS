using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    public class DonorController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
