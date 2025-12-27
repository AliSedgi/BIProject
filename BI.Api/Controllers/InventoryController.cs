using BI.Application.DTO;
using BI.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace BI.Api.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    public class InventoryController : ControllerBase
    {
        private readonly IInventoryRepository _repo;

        public InventoryController(IInventoryRepository repo)
        {
            _repo = repo;
        }

    
        [HttpGet("total-available")]
        public async Task<IActionResult> GetTotalAvailable()
        {
            var count = await _repo.GetTotalAvailableProductsCountAsync();
            return Ok(new { TotalAvailableProducts = count });
        }


        [HttpGet("low-stock")]
        public async Task<IActionResult> GetLowStock([FromQuery] int? threshold = null)
        {
            var products = await _repo.GetLowStockProductsAsync(threshold);
            return Ok(products);
        }


        [HttpGet("turnover-rate")]
        public async Task<IActionResult> GetTurnoverRate()
        {
            var turnover = await _repo.GetInventoryTurnoverRateAsync();
            return Ok(turnover);
        }
    }
}

