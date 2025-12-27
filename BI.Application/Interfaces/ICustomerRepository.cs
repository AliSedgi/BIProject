using BI.Application.DTO;

namespace BI.Application.Interfaces
{
    public interface ICustomerRepository
    {
       
        Task<double> GetRetentionRateAsync();
        
     
        Task<decimal> GetAverageBasketValueAsync(DateTime? startDate = null, DateTime? endDate = null);
        
        
        Task<List<PeakTimeDTO>> GetPeakShoppingHoursAsync();
        
        Task<List<BuyingPatternDTO>> GetBuyingPatternsAsync();
        
     
        Task<double> GetAverageTimeOnSiteAsync(DateTime? startDate = null, DateTime? endDate = null);
        
        
        Task<double> GetCartAbandonmentRateAsync(DateTime? startDate = null, DateTime? endDate = null);
        
     
        Task<CustomerRecommendationDTO> GetCustomerRecommendationsAsync(int customerId);
        
        Task<string> GetFavoriteCategoryAsync(int customerId);
     
        Task<List<CustomerGrowthDTO>> GetMonthlyGrowthRateAsync();
    }
}
