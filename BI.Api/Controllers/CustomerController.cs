using BI.Application.DTO;
using BI.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace BI.Api.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    public class CustomerController : ControllerBase
    {
        private readonly ICustomerRepository _repo;
        
        public CustomerController(ICustomerRepository repo) => _repo = repo;


        [HttpGet("retention-rate")]
        public async Task<IActionResult> GetRetentionRate()
        {
            var rate = await _repo.GetRetentionRateAsync();
            return Ok(new { RetentionRate = rate });
        }

  
        [HttpGet("average-basket")]
        public async Task<IActionResult> GetAverageBasket([FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var value = await _repo.GetAverageBasketValueAsync(startDate, endDate);
            return Ok(new { AverageBasketValue = value });
        }

        [HttpGet("peak-hours")]
        public async Task<IActionResult> GetPeakHours()
        {
            var peakHours = await _repo.GetPeakShoppingHoursAsync();
            return Ok(peakHours);
        }

     
        [HttpGet("buying-patterns")]
        public async Task<IActionResult> GetBuyingPatterns()
        {
            var patterns = await _repo.GetBuyingPatternsAsync();
            return Ok(patterns);
        }


        [HttpGet("average-time-on-site")]
        public async Task<IActionResult> GetAverageTimeOnSite([FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var time = await _repo.GetAverageTimeOnSiteAsync(startDate, endDate);
            return Ok(new { AverageTimeOnSiteSeconds = time, AverageTimeOnSiteMinutes = time / 60 });
        }

  
        [HttpGet("cart-abandonment-rate")]
        public async Task<IActionResult> GetCartAbandonmentRate([FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var rate = await _repo.GetCartAbandonmentRateAsync(startDate, endDate);
            return Ok(new { CartAbandonmentRate = rate });
        }


        [HttpGet("recommendations/{customerId}")]
        public async Task<IActionResult> GetRecommendations(int customerId)
        {
            var recommendations = await _repo.GetCustomerRecommendationsAsync(customerId);
            return Ok(recommendations);
        }


        [HttpGet("favorite-category/{customerId}")]
        public async Task<IActionResult> GetFavoriteCategory(int customerId)
        {
            var category = await _repo.GetFavoriteCategoryAsync(customerId);
            return Ok(new { FavoriteCategory = category });
        }

        [HttpGet("growth-rate")]
        public async Task<IActionResult> GetGrowthRate()
        {
            var growth = await _repo.GetMonthlyGrowthRateAsync();
            return Ok(growth);
        }
    }
}

