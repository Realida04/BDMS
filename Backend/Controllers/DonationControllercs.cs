using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    public class DonationControllercs : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
