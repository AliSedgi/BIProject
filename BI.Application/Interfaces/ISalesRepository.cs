using BI.Application.DTO;

namespace BI.Application.Interfaces
{
    public interface ISalesRepository
    {
        Task<List<DailySalesDTO>> GetDailySalesAsync(DateTime? startDate = null, DateTime? endDate = null);
        
        Task<List<WeeklySalesDTO>> GetWeeklySalesAsync(DateTime? startDate = null, DateTime? endDate = null);
        
        Task<List<MonthlySalesDTO>> GetMonthlySalesAsync(DateTime? startDate = null, DateTime? endDate = null);
        
        Task<List<PurchaseCountDTO>> GetPurchaseCountByPeriodAsync(DateTime startDate, DateTime endDate, string periodType);
        
        Task<SalesComparisonDTO> CompareSalesAsync(string comparisonType, int period1, int period2);
        
        Task<List<DiscountImpactDTO>> GetDiscountImpactOnProfitAsync();
        
        Task<decimal> GetAverageBasketValueAsync(DateTime? startDate = null, DateTime? endDate = null);
    }
}
