using BI.Application.DTO;

namespace BI.Application.Interfaces
{
    public interface IFinancialRepository
    {
        Task<FinancialSummaryDTO> GetFinancialSummaryAsync(DateTime? startDate = null, DateTime? endDate = null);
        
        Task<decimal> GetTotalRevenueAsync(DateTime? startDate = null, DateTime? endDate = null);
        
        Task<decimal> GetTotalProfitAsync(DateTime? startDate = null, DateTime? endDate = null);
        
        Task<decimal> GetTotalExpensesAsync(DateTime? startDate = null, DateTime? endDate = null);
        
        Task<List<FinancialTransactionDTO>> GetFinancialTransactionsAsync(int? type = null, DateTime? startDate = null, DateTime? endDate = null);
    }
}

