using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    public class Hospital : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
