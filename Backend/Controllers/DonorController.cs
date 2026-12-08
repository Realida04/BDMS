using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    public class Donor : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
