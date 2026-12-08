using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    public class RequestDonationController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
