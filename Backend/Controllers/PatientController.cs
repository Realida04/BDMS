using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    public class PatientController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
