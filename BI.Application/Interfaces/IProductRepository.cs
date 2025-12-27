using BI.Application.DTO;

namespace BI.Application.Interfaces
{
    public interface IProductRepository
    {
        Task<int> GetTotalAvailableProductsAsync();
        
        Task<List<ProductStockAlertDTO>> GetLowStockProductsAsync(int threshold);
        
        Task<List<TopSellingProductDTO>> GetTopSellingProductsAsync(int count, DateTime? startDate = null, DateTime? endDate = null);
        
        Task<List<LowSellingProductDTO>> GetLowSellingProductsAsync(int count, DateTime? startDate = null, DateTime? endDate = null);
        
        Task<List<ProductProfitDTO>> GetProductProfitAsync(DateTime? startDate = null, DateTime? endDate = null);
        
        Task<List<ProductTurnoverDTO>> GetProductTurnoverRateAsync();
    }
}

