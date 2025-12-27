using BI.Application.DTO;

namespace BI.Application.Interfaces
{
    public interface IInventoryRepository
    {
        Task<int> GetTotalAvailableProductsCountAsync();
        
        Task<List<StockStatusDTO>> GetLowStockProductsAsync(int? threshold = null);
        
        Task<List<ProductTurnoverDTO>> GetInventoryTurnoverRateAsync();
    }
}

