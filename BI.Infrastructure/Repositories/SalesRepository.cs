using BI.Application.DTO;
using BI.Application.Interfaces;
using BI.Domain;
using BI.Infrastructure.Context;
using Microsoft.EntityFrameworkCore;

namespace BI.Infrastructure.Repositories
{
    public class SalesRepository : ISalesRepository
    {
        private readonly BIContext _context;

        public SalesRepository(BIContext context)
        {
            _context = context;
        }

        public async Task<List<DailySalesDTO>> GetDailySalesAsync(DateTime? startDate = null, DateTime? endDate = null)
        {
            var query = _context.Orders
                .Include(o => o.OrderItems)
                .Where(o => o.Status == (int)OrderStatus.Paid)
                .AsQueryable();

            if (startDate.HasValue)
                query = query.Where(o => o.CreatedAt >= startDate.Value);

            if (endDate.HasValue)
                query = query.Where(o => o.CreatedAt <= endDate.Value);

            return await query
                .GroupBy(o => o.CreatedAt.Date)
                .Select(g => new DailySalesDTO
                {
                    Date = g.Key,
                    Revenue = g.Sum(o => o.TotalAmount),
                    Profit = g.SelectMany(o => o.OrderItems).Sum(oi => (oi.PriceAtPurchase - oi.CostAtPurchase) * oi.Quantity),
                    OrderCount = g.Count(),
                    AverageOrderValue = g.Average(o => o.TotalAmount)
                })
                .OrderByDescending(x => x.Date)
                .ToListAsync();
        }

        public async Task<List<WeeklySalesDTO>> GetWeeklySalesAsync(DateTime? startDate = null, DateTime? endDate = null)
        {
            var query = _context.Orders
                .Include(o => o.OrderItems)
                .Where(o => o.Status == (int)OrderStatus.Paid)
                .AsQueryable();

            if (startDate.HasValue)
                query = query.Where(o => o.CreatedAt >= startDate.Value);

            if (endDate.HasValue)
                query = query.Where(o => o.CreatedAt <= endDate.Value);

            var result = await query
                .ToListAsync();

            return result
                .GroupBy(o => GetWeekOfYear(o.CreatedAt))
                .Select(g => new WeeklySalesDTO
                {
                    Year = g.Key.Year,
                    Week = g.Key.Week,
                    WeekStart = g.Min(o => o.CreatedAt.Date),
                    WeekEnd = g.Max(o => o.CreatedAt.Date),
                    Revenue = g.Sum(o => o.TotalAmount),
                    Profit = g.SelectMany(o => o.OrderItems).Sum(oi => (oi.PriceAtPurchase - oi.CostAtPurchase) * oi.Quantity),
                    OrderCount = g.Count(),
                    AverageOrderValue = g.Average(o => o.TotalAmount)
                })
                .OrderByDescending(x => x.Year)
                .ThenByDescending(x => x.Week)
                .ToList();
        }

        public async Task<List<MonthlySalesDTO>> GetMonthlySalesAsync(DateTime? startDate = null, DateTime? endDate = null)
        {
            var query = _context.Orders
                .Include(o => o.OrderItems)
                .Where(o => o.Status == (int)OrderStatus.Paid)
                .AsQueryable();

            if (startDate.HasValue)
                query = query.Where(o => o.CreatedAt >= startDate.Value);

            if (endDate.HasValue)
                query = query.Where(o => o.CreatedAt <= endDate.Value);

            return await query
                .GroupBy(o => new { o.CreatedAt.Year, o.CreatedAt.Month })
                .Select(g => new MonthlySalesDTO
                {
                    Year = g.Key.Year,
                    Month = g.Key.Month,
                    Revenue = g.Sum(o => o.TotalAmount),
                    NetProfit = g.SelectMany(o => o.OrderItems).Sum(oi => (oi.PriceAtPurchase - oi.CostAtPurchase) * oi.Quantity),
                    TotalOrders = g.Count()
                })
                .OrderByDescending(x => x.Year)
                .ThenByDescending(x => x.Month)
                .ToListAsync();
        }

        public async Task<List<PurchaseCountDTO>> GetPurchaseCountByPeriodAsync(DateTime startDate, DateTime endDate, string periodType)
        {
            var query = _context.Orders
                .Where(o => o.Status == (int)OrderStatus.Paid && o.CreatedAt >= startDate && o.CreatedAt <= endDate)
                .AsQueryable();

            return periodType.ToLower() switch
            {
                "daily" => await query
                    .GroupBy(o => o.CreatedAt.Date)
                    .Select(g => new PurchaseCountDTO
                    {
                        Period = g.Key.ToString("yyyy-MM-dd"),
                        PeriodStart = g.Key,
                        PeriodEnd = g.Key,
                        PurchaseCount = g.Count(),
                        TotalRevenue = g.Sum(o => o.TotalAmount)
                    })
                    .OrderBy(x => x.PeriodStart)
                    .ToListAsync(),
                "weekly" => await query
                    .ToListAsync()
                    .ContinueWith(t => t.Result
                        .GroupBy(o => GetWeekOfYear(o.CreatedAt))
                        .Select(g => new PurchaseCountDTO
                        {
                            Period = $"{g.Key.Year}-W{g.Key.Week}",
                            PeriodStart = g.Min(o => o.CreatedAt.Date),
                            PeriodEnd = g.Max(o => o.CreatedAt.Date),
                            PurchaseCount = g.Count(),
                            TotalRevenue = g.Sum(o => o.TotalAmount)
                        })
                        .OrderBy(x => x.PeriodStart)
                        .ToList()),
                "monthly" => await query
                    .GroupBy(o => new { o.CreatedAt.Year, o.CreatedAt.Month })
                    .Select(g => new PurchaseCountDTO
                    {
                        Period = $"{g.Key.Year}-{g.Key.Month:D2}",
                        PeriodStart = new DateTime(g.Key.Year, g.Key.Month, 1),
                        PeriodEnd = new DateTime(g.Key.Year, g.Key.Month, DateTime.DaysInMonth(g.Key.Year, g.Key.Month)),
                        PurchaseCount = g.Count(),
                        TotalRevenue = g.Sum(o => o.TotalAmount)
                    })
                    .OrderBy(x => x.PeriodStart)
                    .ToListAsync(),
                _ => throw new ArgumentException("Invalid period type. Use 'daily', 'weekly', or 'monthly'")
            };
        }

        public async Task<SalesComparisonDTO> CompareSalesAsync(string comparisonType, int period1, int period2)
        {
            var now = DateTime.UtcNow;
            DateTime start1, end1, start2, end2;
            string label1, label2;

            if (comparisonType.ToLower() == "monthly")
            {
                var month1 = period1;
                var month2 = period2;
                var year = now.Year-1;
                start1 = new DateTime(year, month1, 1);
                end1 = new DateTime(year, month1, DateTime.DaysInMonth(year, month1));
                start2 = new DateTime(year, month2, 1);
                end2 = new DateTime(year, month2, DateTime.DaysInMonth(year, month2));
                label1 = $"{year}-{month1:D2}";
                label2 = $"{year}-{month2:D2}";
            }
            else // yearly
            {
                start1 = new DateTime(period1, 1, 1);
                end1 = new DateTime(period1, 12, 31);
                start2 = new DateTime(period2, 1, 1);
                end2 = new DateTime(period2, 12, 31);
                label1 = period1.ToString();
                label2 = period2.ToString();
            }

            var orders1 = await _context.Orders
                .Include(o => o.OrderItems)
                .Where(o => o.Status == (int)OrderStatus.Paid && o.CreatedAt >= start1 && o.CreatedAt <= end1)
                .ToListAsync();

            var orders2 = await _context.Orders
                .Include(o => o.OrderItems)
                .Where(o => o.Status == (int)OrderStatus.Paid && o.CreatedAt >= start2 && o.CreatedAt <= end2)
                .ToListAsync();

            var revenue1 = orders1.Sum(o => o.TotalAmount);
            var revenue2 = orders2.Sum(o => o.TotalAmount);
            var profit1 = orders1.SelectMany(o => o.OrderItems).Sum(oi => (oi.PriceAtPurchase - oi.CostAtPurchase) * oi.Quantity);
            var profit2 = orders2.SelectMany(o => o.OrderItems).Sum(oi => (oi.PriceAtPurchase - oi.CostAtPurchase) * oi.Quantity);

            return new SalesComparisonDTO
            {
                ComparisonType = comparisonType,
                Period1Label = label1,
                Period2Label = label2,
                Period1Revenue = revenue1,
                Period2Revenue = revenue2,
                Period1Profit = profit1,
                Period2Profit = profit2,
                RevenueGrowthPercentage = revenue1 > 0 ? (double)((revenue2 - revenue1) / revenue1) * 100 : 0,
                ProfitGrowthPercentage = profit1 > 0 ? (double)((profit2 - profit1) / profit1) * 100 : 0
            };
        }

        public async Task<List<DiscountImpactDTO>> GetDiscountImpactOnProfitAsync()
        {
            return await _context.Orders
                .Include(o => o.OrderItems)
                .Where(o => o.Status == (int)OrderStatus.Paid && o.TotalDiscount > 0)
                .GroupBy(o => Math.Round(o.DiscountPercentage, 0))
                .Select(g => new DiscountImpactDTO
                {
                    DiscountPercentage = g.Key,
                    OrderCount = g.Count(),
                    TotalRevenue = g.Sum(o => o.TotalAmount),
                    TotalProfit = g.SelectMany(o => o.OrderItems).Sum(oi => (oi.PriceAtPurchase - oi.CostAtPurchase) * oi.Quantity),
                    AverageOrderValue = g.Average(o => o.TotalAmount),
                    ProfitMargin = g.Sum(o => o.TotalAmount) > 0
                        ? (double)(g.SelectMany(o => o.OrderItems).Sum(oi => (oi.PriceAtPurchase - oi.CostAtPurchase) * oi.Quantity) / g.Sum(o => o.TotalAmount)) * 100
                        : 0
                })
                .OrderBy(x => x.DiscountPercentage)
                .ToListAsync();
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

        private (int Year, int Week) GetWeekOfYear(DateTime date)
        {
            var culture = System.Globalization.CultureInfo.CurrentCulture;
            var calendar = culture.Calendar;
            var week = calendar.GetWeekOfYear(date, culture.DateTimeFormat.CalendarWeekRule, culture.DateTimeFormat.FirstDayOfWeek);
            return (date.Year, week);
        }
    }
}

