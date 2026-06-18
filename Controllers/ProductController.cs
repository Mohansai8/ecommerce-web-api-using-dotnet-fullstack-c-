using Microsoft.AspNetCore.Mvc;
using ECommerceAPI.Data;
using ECommerceAPI.Models;

namespace ECommerceAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ProductController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public IActionResult AddProduct(Product product)
        {
            _context.Products.Add(product);
            _context.SaveChanges();

            return Ok("Product Added");
        }

        [HttpGet]
        public IActionResult GetProducts()
        {
            return Ok(_context.Products.ToList());
        }

        [HttpGet("search")]
        public IActionResult Search(string keyword)
        {
            var products = _context.Products
                .Where(p => p.Name.Contains(keyword))
                .ToList();

            return Ok(products);
        }
        [HttpGet("category/{category}")]
public IActionResult GetByCategory(string category)
{
    var products = _context.Products
        .Where(p => p.Category == category)
        .ToList();

    return Ok(products);
}
[HttpDelete("all")]
public IActionResult DeleteAllProducts()
{
    _context.Products.RemoveRange(_context.Products);
    _context.SaveChanges();

    return Ok("All products deleted");
}
    }
}
