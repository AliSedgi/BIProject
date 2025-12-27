using BI.Application.DTO;
using BI.Application.Interfaces;
using BI.Infrastructure.Context;
using Microsoft.EntityFrameworkCore;

namespace BI.Infrastructure.Repositories
{
    public class ProductRepository : IProductRepository
    {
        private readonly BIContext _context;

        public ProductRepository(BIContext context)
        {
            _context = context;
        }

        public async Task<int> GetTotalAvailableProductsAsync()
        {
            return await _context.Products
                .Where(p => p.Inventory != null && p.Inventory.StockLevel > 0)
                .CountAsync();
        }

        public async Task<List<ProductStockAlertDTO>> GetLowStockProductsAsync(int threshold)
        {
            return await _context.Products
                .Where(p => p.Inventory != null && p.Inventory.StockLevel <= threshold)
                .Select(p => new ProductStockAlertDTO
                {
                    ProductId = p.Id,
                    ProductName = p.Name,
                    CurrentStock = p.Inventory.StockLevel,
                    ReorderLevel = p.Inventory.ReorderLevel,
                    Status = p.Inventory.StockLevel <= p.Inventory.ReorderLevel ? "بحرانی" : "کم"
                })
                .OrderBy(p => p.CurrentStock)
                .ToListAsync();
        }

        public async Task<List<TopSellingProductDTO>> GetTopSellingProductsAsync(int count, DateTime? startDate = null, DateTime? endDate = null)
        {
            var query = _context.OrderItems
                .Include(oi => oi.Order)
                .Include(oi => oi.Product)
                .AsQueryable();

            if (startDate.HasValue)
                query = query.Where(oi => oi.Order.CreatedAt >= startDate.Value);

            if (endDate.HasValue)
                query = query.Where(oi => oi.Order.CreatedAt <= endDate.Value);

            return await query
                .Where(oi => oi.Order.Status == 2) 
                .GroupBy(oi => new { oi.ProductId, oi.Product.Name })
                .Select(g => new TopSellingProductDTO
                {
                    ProductId = g.Key.ProductId,
                    ProductName = g.Key.Name,
                    TotalQuantitySold = g.Sum(oi => oi.Quantity),
                    TotalRevenue = g.Sum(oi => oi.Quantity * oi.PriceAtPurchase)
                })
                .OrderByDescending(x => x.TotalQuantitySold)
                .Take(count)
                .ToListAsync();
        }

        public async Task<List<LowSellingProductDTO>> GetLowSellingProductsAsync(int count, DateTime? startDate = null, DateTime? endDate = null)
        {
            var query = _context.OrderItems
                .Include(oi => oi.Order)
                .Include(oi => oi.Product)
                .AsQueryable();

            if (startDate.HasValue)
                query = query.Where(oi => oi.Order.CreatedAt >= startDate.Value);

            if (endDate.HasValue)
                query = query.Where(oi => oi.Order.CreatedAt <= endDate.Value);

            return await query
                .Where(oi => oi.Order.Status == 2)
                .GroupBy(oi => new { oi.ProductId, oi.Product.Name })
                .Select(g => new LowSellingProductDTO
                {
                    ProductId = g.Key.ProductId,
                    ProductName = g.Key.Name,
                    TotalQuantitySold = g.Sum(oi => oi.Quantity),
                    TotalRevenue = g.Sum(oi => oi.Quantity * oi.PriceAtPurchase)
                })
                .OrderBy(x => x.TotalQuantitySold)
                .Take(count)
                .ToListAsync();
        }

        public async Task<List<ProductProfitDTO>> GetProductProfitAsync(DateTime? startDate = null, DateTime? endDate = null)
        {
            var query = _context.OrderItems
                .Include(oi => oi.Order)
                .Include(oi => oi.Product)
                .AsQueryable();

            if (startDate.HasValue)
                query = query.Where(oi => oi.Order.CreatedAt >= startDate.Value);

            if (endDate.HasValue)
                query = query.Where(oi => oi.Order.CreatedAt <= endDate.Value);

            return await query
                .Where(oi => oi.Order.Status == 2)
                .GroupBy(oi => new { oi.ProductId, oi.Product.Name })
                .Select(g => new ProductProfitDTO
                {
                    ProductId = g.Key.ProductId,
                    ProductName = g.Key.Name,
                    TotalRevenue = g.Sum(oi => oi.Quantity * oi.PriceAtPurchase),
                    TotalCost = g.Sum(oi => oi.Quantity * oi.CostAtPurchase),
                    Profit = g.Sum(oi => (oi.PriceAtPurchase - oi.CostAtPurchase) * oi.Quantity),
                    ProfitMargin = g.Sum(oi => oi.Quantity * oi.PriceAtPurchase) > 0
                        ? (g.Sum(oi => (oi.PriceAtPurchase - oi.CostAtPurchase) * oi.Quantity) / g.Sum(oi => oi.Quantity * oi.PriceAtPurchase)) * 100
                        : 0
                })
                .OrderByDescending(x => x.Profit)
                .ToListAsync();
        }

        public async Task<List<ProductTurnoverDTO>> GetProductTurnoverRateAsync()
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

