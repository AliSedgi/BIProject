using BI.Application.DTO;
using BI.Application.Interfaces;
using BI.Domain;
using BI.Infrastructure.Context;
using Microsoft.EntityFrameworkCore;

namespace BI.Infrastructure.Repositories
{
    public class CustomerRepository : ICustomerRepository
    {
        private readonly BIContext _context;
        
        public CustomerRepository(BIContext context) => _context = context;

        public async Task<double> GetRetentionRateAsync()
        {
            var total = await _context.Customers.CountAsync();
            if (total == 0) return 0;
            var returning = await _context.Customers.CountAsync(c => c.Orders.Count(o => o.Status == (int)OrderStatus.Paid) > 1);
            return (double)returning / total * 100;
        }

        public async Task<decimal> GetAverageBasketValueAsync(DateTime? startDate = null, DateTime? endDate = null)
        {
            var query = _context.Orders
                .Where(o => o.Status == (int)OrderStatus.Paid)
                .AsQueryable();

            if (startDate.HasValue)
                query = query.Where(o => o.CreatedAt >= startDate.Value);

            if (endDate.HasValue)
                query = query.Where(o => o.CreatedAt <= endDate.Value);

            return await query.AverageAsync(o => (decimal?)o.TotalAmount) ?? 0;
        }

        public async Task<List<PeakTimeDTO>> GetPeakShoppingHoursAsync()
        {
            return await _context.Orders
                .Where(o => o.Status == (int)OrderStatus.Paid)
                .GroupBy(o => o.CreatedAt.Hour)
                .Select(g => new PeakTimeDTO { Hour = g.Key, OrderCount = g.Count() })
                .OrderByDescending(x => x.OrderCount)
                .ToListAsync();
        }

        public async Task<List<BuyingPatternDTO>> GetBuyingPatternsAsync()
        {
            var patterns = new List<BuyingPatternDTO>();

            var rawData = _context.Orders
        .Where(o => o.Status == (int)OrderStatus.Paid)
        .AsEnumerable() // <-- boundary between SQL and C#
        .GroupBy(o => o.CreatedAt.DayOfWeek)
        .Select(g => new
        {
            Day = g.Key,
            Count = g.Count()
        })
        .ToList();
            var dayOfWeekPattern = rawData.Select(x => new BuyingPatternDTO
            {
                PatternName = $"روز هفته: {x.Day}",
                Frequency = x.Count
            }).ToList();
            patterns.AddRange(dayOfWeekPattern);

            // الگوی فاصله خرید (مشتریانی که بیش از یک خرید دارند)
            var repeatCustomers = await _context.Customers
                .Where(c => c.Orders.Count(o => o.Status == (int)OrderStatus.Paid) > 1)
                .CountAsync();
            
            patterns.Add(new BuyingPatternDTO
            {
                PatternName = "مشتریان بازگشتی",
                Frequency = repeatCustomers
            });

            return patterns;
        }

        public async Task<double> GetAverageTimeOnSiteAsync(DateTime? startDate = null, DateTime? endDate = null)
        {
            var query = _context.Set<CustomerSession>().AsQueryable();

            if (startDate.HasValue)
                query = query.Where(s => s.SessionStart >= startDate.Value);

            if (endDate.HasValue)
                query = query.Where(s => s.SessionStart <= endDate.Value);

            return await query
                .Where(s => s.DurationInSeconds > 0)
                .AverageAsync(s => (double?)s.DurationInSeconds) ?? 0;
        }

        public async Task<double> GetCartAbandonmentRateAsync(DateTime? startDate = null, DateTime? endDate = null)
        {
            var query = _context.Orders.AsQueryable();

            if (startDate.HasValue)
                query = query.Where(o => o.CreatedAt >= startDate.Value);

            if (endDate.HasValue)
                query = query.Where(o => o.CreatedAt <= endDate.Value);

            var totalCarts = await query.CountAsync();
            if (totalCarts == 0) return 0;

            var abandonedCarts = await query.CountAsync(o => o.Status == (int)OrderStatus.Abandoned);
            return (double)abandonedCarts / totalCarts * 100;
        }

        public async Task<CustomerRecommendationDTO> GetCustomerRecommendationsAsync(int customerId)
        {
            var customer = await _context.Customers
                .Include(c => c.Orders)
                    .ThenInclude(o => o.OrderItems)
                        .ThenInclude(oi => oi.Product)
                            .ThenInclude(p => p.Category)
                .FirstOrDefaultAsync(c => c.Id == customerId);

            if (customer == null)
                return new CustomerRecommendationDTO
                {
                    CustomerId = customerId,
                    CustomerName = "Unknown",
                    FavoriteCategory = "None",
                    RecommendedProductIds = new List<int>(),
                    RecommendationReason = "Customer not found"
                };

            var favoriteCategory = await GetFavoriteCategoryAsync(customerId);

            // پیشنهاد محصولات از دسته محبوب مشتری
            var recommendedProducts = await _context.Products
                .Where(p => p.Category.Name == favoriteCategory && p.Inventory.StockLevel > 0)
                .OrderByDescending(p => p.OrderItems.Sum(oi => oi.Quantity))
                .Take(5)
                .Select(p => p.Id)
                .ToListAsync();

            return new CustomerRecommendationDTO
            {
                CustomerId = customerId,
                CustomerName = customer.FullName,
                FavoriteCategory = favoriteCategory,
                RecommendedProductIds = recommendedProducts,
                RecommendationReason = $"بر اساس خریدهای قبلی شما در دسته {favoriteCategory}"
            };
        }

        public async Task<string> GetFavoriteCategoryAsync(int customerId)
        {
            var fav = await _context.OrderItems
                .Include(oi => oi.Order)
                .Include(oi => oi.Product)
                    .ThenInclude(p => p.Category)
                .Where(oi => oi.Order.CustomerId == customerId && oi.Order.Status == (int)OrderStatus.Paid)
                .GroupBy(oi => oi.Product.Category.Name)
                .OrderByDescending(g => g.Count())
                .Select(g => g.Key)
                .FirstOrDefaultAsync();

            return fav ?? "بدون تاریخچه خرید";
        }

        public async Task<List<CustomerGrowthDTO>> GetMonthlyGrowthRateAsync()
        {
            var rawData = await _context.Customers
       .GroupBy(c => new { c.CreatedAt.Year, c.CreatedAt.Month })
       .Select(g => new
       {
           Year = g.Key.Year,
           Month = g.Key.Month,
           Count = g.Count()
       })
       .OrderByDescending(x => x.Year)
       .ThenByDescending(x => x.Month)
       .ToListAsync();
            var result = rawData.Select(x => new CustomerGrowthDTO
            {
                Period = $"{x.Year}/{x.Month:D2}",
                NewCustomers = x.Count
            }).ToList();
            return result;
        }
    }
}

