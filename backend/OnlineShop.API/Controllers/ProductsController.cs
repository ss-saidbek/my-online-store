using Microsoft.AspNetCore.Mvc;

namespace OnlineShop.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetProducts()
        {
            var products = new[]
            {
                new { Id = 1, Name = "iPhone 14", Price = 8000000, Category = "Telefon", Description = "Yangi avlod smartphone" },
                new { Id = 2, Name = "Samsung TV", Price = 5000000, Category = "Televizor", Description = "55 dyuymli Smart TV" },
                new { Id = 3, Name = "Laptop", Price = 7000000, Category = "Kompyuter", Description = "Ish va o'yinlar uchun" }
            };
            
            return Ok(products);
        }
    }
}
