using Microsoft.AspNetCore.Mvc;
using ECommerceAPI.Data;
using ECommerceAPI.Models;

namespace ECommerceAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrderController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public OrderController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpPost("buy")]
        public IActionResult BuyProduct( int productId)
        {
            var product = _context.Products.Find(productId);

            if (product == null)
                return NotFound();

           

            var order = new Order
            {
               
                TotalAmount = product.Price,
                OrderDate = DateTime.Now
            };

            _context.Orders.Add(order);
            _context.SaveChanges();

            return Ok("Order Placed Successfully");
        }
    }
}