using BI.Application.DTO;
using BI.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace BI.Api.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    public class FinancialController : ControllerBase
    {
        private readonly IFinancialRepository _repository;

        public FinancialController(IFinancialRepository repository)
        {
            _repository = repository;
        }


        [HttpGet("summary")]
        public async Task<IActionResult> GetSummary([FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var summary = await _repository.GetFinancialSummaryAsync(startDate, endDate);
            return Ok(summary);
        }

      
        [HttpGet("revenue")]
        public async Task<IActionResult> GetRevenue([FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var revenue = await _repository.GetTotalRevenueAsync(startDate, endDate);
            return Ok(new { TotalRevenue = revenue });
        }

        [HttpGet("profit")]
        public async Task<IActionResult> GetProfit([FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var profit = await _repository.GetTotalProfitAsync(startDate, endDate);
            return Ok(new { TotalProfit = profit });
        }

        [HttpGet("expenses")]
        public async Task<IActionResult> GetExpenses([FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var expenses = await _repository.GetTotalExpensesAsync(startDate, endDate);
            return Ok(new { TotalExpenses = expenses });
        }

        [HttpGet("transactions")]
        public async Task<IActionResult> GetTransactions([FromQuery] int? type = null, [FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
        {
            var transactions = await _repository.GetFinancialTransactionsAsync(type, startDate, endDate);
            return Ok(transactions);
        }
    }
}