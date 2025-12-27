using BI.Application.DTO;
using BI.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace BI.Api.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    public class ProductController : ControllerBase
    {
        private readonly IProductRepository _repo;

        public ProductController(IProductRepository repo)
        {
            _repo = repo;
        }


        [HttpGet("total-available")]
        public async Task<IActionResult> GetTotalAvailable()
        {
            var count = await _repo.GetTotalAvailableProductsAsync();
            return Ok(new { TotalAvailableProducts = count });
        }

  
        [HttpGet("low-stock")]
        public async Task<IActionResult> GetLowStock([FromQuery] int threshold = 10)
        {
            var products = await _repo.GetLowStockProductsAsync(threshold);
            return Ok(products);
        }

        [HttpGet("top-selling")]
        public async Task<IActionResult> GetTopSelling([FromQuery] int count = 10, [FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var products = await _repo.GetTopSellingProductsAsync(count, startDate, endDate);
            return Ok(products);
        }

        [HttpGet("low-selling")]
        public async Task<IActionResult> GetLowSelling([FromQuery] int count = 10, [FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var products = await _repo.GetLowSellingProductsAsync(count, startDate, endDate);
            return Ok(products);
        }

 
        [HttpGet("profit")]
        public async Task<IActionResult> GetProductProfit([FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var profits = await _repo.GetProductProfitAsync(startDate, endDate);
            return Ok(profits);
        }

        [HttpGet("turnover-rate")]
        public async Task<IActionResult> GetTurnoverRate()
        {
            var turnover = await _repo.GetProductTurnoverRateAsync();
            return Ok(turnover);
        }
    }
}

