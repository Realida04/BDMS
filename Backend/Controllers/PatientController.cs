using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    public class Patient : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
