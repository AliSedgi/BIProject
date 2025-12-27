using BI.Application.DTO;
using BI.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace BI.Api.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    public class AnalyticsController : ControllerBase
    {
        private readonly IAnalyticsRepository _analyticsRepository;

        public AnalyticsController(IAnalyticsRepository analyticsRepository)
        {
            _analyticsRepository = analyticsRepository;
        }

      
        [HttpGet("dashboard")]
        public async Task<IActionResult> GetDashboard()
        {
            var dashboard = await _analyticsRepository.GetDashboardSummaryAsync();
            return Ok(dashboard);
        }

    
        [HttpGet("comprehensive-report")]
        public async Task<IActionResult> GetComprehensiveReport([FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var report = await _analyticsRepository.GetComprehensiveReportAsync(startDate, endDate);
            return Ok(report);
        }
    }
}

