using BI.Application.DTO;
using BI.Application.Interfaces;
using BI.Infrastructure.Context;
using Microsoft.EntityFrameworkCore;

namespace BI.Infrastructure.Repositories
{
    public class InventoryRepository : IInventoryRepository
    {
        private readonly BIContext _context;

        public InventoryRepository(BIContext context)
        {
            _context = context;
        }

        public async Task<int> GetTotalAvailableProductsCountAsync()
        {
            return await _context.Products
                .Where(p => p.Inventory != null && p.Inventory.StockLevel > 0)
                .CountAsync();
        }

        public async Task<List<StockStatusDTO>> GetLowStockProductsAsync(int? threshold = null)
        {
            var query = _context.Products
                .Where(p => p.Inventory != null)
                .AsQueryable();

            if (threshold.HasValue)
            {
                query = query.Where(p => p.Inventory.StockLevel <= threshold.Value);
            }
            else
            {
                query = query.Where(p => p.Inventory.StockLevel <= p.Inventory.ReorderLevel);
            }

            return await query
                .Select(p => new StockStatusDTO
                {
                    ProductName = p.Name,
                    CurrentStock = p.Inventory.StockLevel,
                    Status = p.Inventory.StockLevel <= p.Inventory.ReorderLevel ? "بحرانی" : "کم",
                    TurnoverRate = p.Inventory.StockLevel > 0
                        ? (double)p.OrderItems.Where(oi => oi.Order.Status == 2).Sum(oi => oi.Quantity) / p.Inventory.StockLevel
                        : 0
                })
                .OrderBy(p => p.CurrentStock)
                .ToListAsync();
        }

        public async Task<List<ProductTurnoverDTO>> GetInventoryTurnoverRateAsync()
        {
            return await _context.Products
                .Where(p => p.Inventory != null)
                .Select(p => new ProductTurnoverDTO
                {
                    ProductId = p.Id,
                    ProductName = p.Name,
                    CurrentStock = p.Inventory.StockLevel,
                    TotalSold = p.OrderItems.Where(oi => oi.Order.Status == 2).Sum(oi => oi.Quantity),
                    TurnoverRate = p.Inventory.StockLevel > 0
                        ? (double)p.OrderItems.Where(oi => oi.Order.Status == 2).Sum(oi => oi.Quantity) / p.Inventory.StockLevel
                        : 0,
                    DaysToSellOut = p.Inventory.StockLevel > 0 && p.OrderItems.Where(oi => oi.Order.Status == 2 && oi.Order.CreatedAt >= DateTime.UtcNow.AddDays(-30)).Sum(oi => oi.Quantity) > 0
                        ? (int)(p.Inventory.StockLevel / ((double)p.OrderItems.Where(oi => oi.Order.Status == 2 && oi.Order.CreatedAt >= DateTime.UtcNow.AddDays(-30)).Sum(oi => oi.Quantity) / 30.0))
                        : 999
                })
                .OrderByDescending(x => x.TurnoverRate)
                .ToListAsync();
        }
    }
}

