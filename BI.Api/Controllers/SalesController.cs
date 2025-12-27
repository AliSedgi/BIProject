using BI.Application.DTO;
using BI.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace BI.Api.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    public class SalesController : ControllerBase
    {
        private readonly ISalesRepository _salesRepository;

        public SalesController(ISalesRepository salesRepository)
        {
            _salesRepository = salesRepository;
        }

        [HttpGet("daily")]
        public async Task<IActionResult> GetDailySales([FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var sales = await _salesRepository.GetDailySalesAsync(startDate, endDate);
            return Ok(sales);
        }


        [HttpGet("weekly")]
        public async Task<IActionResult> GetWeeklySales([FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var sales = await _salesRepository.GetWeeklySalesAsync(startDate, endDate);
            return Ok(sales);
        }


        [HttpGet("monthly")]
        public async Task<IActionResult> GetMonthlySales([FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var sales = await _salesRepository.GetMonthlySalesAsync(startDate, endDate);
            return Ok(sales);
        }


        [HttpGet("purchase-count")]
        public async Task<IActionResult> GetPurchaseCount([FromQuery] DateTime startDate, [FromQuery] DateTime endDate, [FromQuery] string periodType = "daily")
        {
            var purchases = await _salesRepository.GetPurchaseCountByPeriodAsync(startDate, endDate, periodType);
            return Ok(purchases);
        }

        [HttpGet("compare")]
        public async Task<IActionResult> CompareSales([FromQuery] string comparisonType, [FromQuery] int period1, [FromQuery] int period2)
        {
            var comparison = await _salesRepository.CompareSalesAsync(comparisonType, period1, period2);
            return Ok(comparison);
        }

     
        [HttpGet("discount-impact")]
        public async Task<IActionResult> GetDiscountImpact()
        {
            var impact = await _salesRepository.GetDiscountImpactOnProfitAsync();
            return Ok(impact);
        }

        
        [HttpGet("average-basket")]
        public async Task<IActionResult> GetAverageBasket([FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var value = await _salesRepository.GetAverageBasketValueAsync(startDate, endDate);
            return Ok(new { AverageBasketValue = value });
        }
    }
}