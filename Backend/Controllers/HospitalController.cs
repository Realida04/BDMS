using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    public class HospitalController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
