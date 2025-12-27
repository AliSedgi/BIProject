using BI.Application.DTO;
using System;
using System.Collections.Generic;
using System.Text;
using System.Transactions;

namespace BI.Application.Interfaces
{
    public interface IBIReportRepository
    {
      
        Task<List<MonthlySalesDTO>> GetMonthlySalesPerformanceAsync();
        Task<List<TopSellingProductDTO>> GetTopSellingProductsAsync(int count);

 
        Task<List<CategoryProfitDTO>> GetCategoryProfitAnalysisAsync();

   
        Task<CustomerBehaviorDTO> GetCustomerBehaviorMetricsAsync();

   
        Task<List<StockStatusDTO>> GetInventoryAlertsAsync();

        Task<FinancialSummaryDTO> GetFinancialSummaryAsync(DateTime startDate, DateTime endDate);
        Task<List<Transaction>> GetTransactionsAsync(int? type, DateTime? startDate, DateTime? endDate);
        Task<object> GetFinancialSummaryAsync(); 



    
        Task<CustomerKpiDTO> GetCustomerKpisAsync();
    }
}
