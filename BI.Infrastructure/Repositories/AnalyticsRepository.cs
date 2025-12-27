using BI.Application.DTO;
using BI.Application.Interfaces;
using BI.Infrastructure.Context;
using Microsoft.EntityFrameworkCore;

namespace BI.Infrastructure.Repositories
{
    public class AnalyticsRepository : IAnalyticsRepository
    {
        private readonly BIContext _context;
        private readonly ICustomerRepository _customerRepository;
        private readonly IProductRepository _productRepository;
        private readonly ISalesRepository _salesRepository;
        private readonly IFinancialRepository _financialRepository;
        private readonly IInventoryRepository _inventoryRepository;

        public AnalyticsRepository(
            BIContext context,
            ICustomerRepository customerRepository,
            IProductRepository productRepository,
            ISalesRepository salesRepository,
            IFinancialRepository financialRepository,
            IInventoryRepository inventoryRepository)
        {
            _context = context;
            _customerRepository = customerRepository;
            _productRepository = productRepository;
            _salesRepository = salesRepository;
            _financialRepository = financialRepository;
            _inventoryRepository = inventoryRepository;
        }

        public async Task<DashboardSummaryDTO> GetDashboardSummaryAsync()
        {
            var today = DateTime.UtcNow.Date;
            var weekStart = today.AddDays(-(int)today.DayOfWeek);
            var monthStart = new DateTime(today.Year, today.Month, 1);

            return new DashboardSummaryDTO
            {
                TodayRevenue = await _salesRepository.GetDailySalesAsync(today, today)
                    .ContinueWith(t => t.Result.FirstOrDefault()?.Revenue ?? 0),
                ThisWeekRevenue = await _salesRepository.GetWeeklySalesAsync(weekStart, today)
                    .ContinueWith(t => t.Result.FirstOrDefault()?.Revenue ?? 0),
                ThisMonthRevenue = await _salesRepository.GetMonthlySalesAsync(monthStart, today)
                    .ContinueWith(t => t.Result.FirstOrDefault()?.Revenue ?? 0),
                TotalCustomers = await _context.Customers.CountAsync(),
                RetentionRate = await _customerRepository.GetRetentionRateAsync(),
                CartAbandonmentRate = await _customerRepository.GetCartAbandonmentRateAsync(),
                TotalProducts = await _productRepository.GetTotalAvailableProductsAsync(),
                LowStockProducts = (await _inventoryRepository.GetLowStockProductsAsync()).Count,
                TotalProfit = await _financialRepository.GetTotalProfitAsync(),
                TotalExpenses = await _financialRepository.GetTotalExpensesAsync()
            };
        }

        public async Task<ComprehensiveReportDTO> GetComprehensiveReportAsync(DateTime? startDate = null, DateTime? endDate = null)
        {
            var dailySales = await _salesRepository.GetDailySalesAsync(startDate, endDate);
            var topSelling = await _productRepository.GetTopSellingProductsAsync(10, startDate, endDate);
            var lowSelling = await _productRepository.GetLowSellingProductsAsync(10, startDate, endDate);
            var categoryProfits = await _context.OrderItems
                .Include(oi => oi.Order)
                .Include(oi => oi.Product)
                    .ThenInclude(p => p.Category)
                .Where(oi => (!startDate.HasValue || oi.Order.CreatedAt >= startDate.Value) &&
                             (!endDate.HasValue || oi.Order.CreatedAt <= endDate.Value) &&
                             oi.Order.Status == 2)
                .GroupBy(oi => oi.Product.Category.Name)
                .Select(g => new CategoryProfitDTO
                {
                    CategoryName = g.Key,
                    TotalRevenue = g.Sum(oi => oi.Quantity * oi.PriceAtPurchase),
                    TotalCost = g.Sum(oi => oi.Quantity * oi.CostAtPurchase),
                    ProfitMargin = g.Sum(oi => oi.Quantity * oi.PriceAtPurchase) > 0
                        ? (g.Sum(oi => (oi.PriceAtPurchase - oi.CostAtPurchase) * oi.Quantity) / g.Sum(oi => oi.Quantity * oi.PriceAtPurchase)) * 100
                        : 0
                })
                .ToListAsync();

            var totalRevenue = dailySales.Sum(d => d.Revenue);
            var totalProfit = dailySales.Sum(d => d.Profit);
            var totalOrders = dailySales.Sum(d => d.OrderCount);

            return new ComprehensiveReportDTO
            {
                Sales = new SalesSummaryDTO
                {
                    TotalRevenue = totalRevenue,
                    TotalProfit = totalProfit,
                    TotalOrders = totalOrders,
                    AverageBasketValue = totalOrders > 0 ? totalRevenue / totalOrders : 0,
                    DailySales = dailySales
                },
                Customers = new CustomerSummaryDTO
                {
                    TotalCustomers = await _context.Customers.CountAsync(),
                    RetentionRate = await _customerRepository.GetRetentionRateAsync(),
                    CartAbandonmentRate = await _customerRepository.GetCartAbandonmentRateAsync(startDate, endDate),
                    AverageTimeOnSite = await _customerRepository.GetAverageTimeOnSiteAsync(startDate, endDate),
                    PeakHours = await _customerRepository.GetPeakShoppingHoursAsync()
                },
                Products = new ProductSummaryDTO
                {
                    TotalProducts = await _productRepository.GetTotalAvailableProductsAsync(),
                    TopSelling = topSelling,
                    LowSelling = lowSelling,
                    CategoryProfits = categoryProfits
                },
                Financial = await _financialRepository.GetFinancialSummaryAsync(startDate, endDate),
                Inventory = new InventorySummaryDTO
                {
                    TotalAvailableProducts = await _inventoryRepository.GetTotalAvailableProductsCountAsync(),
                    LowStockCount = (await _inventoryRepository.GetLowStockProductsAsync()).Count,
                    LowStockProducts = await _inventoryRepository.GetLowStockProductsAsync(),
                    TurnoverRates = await _inventoryRepository.GetInventoryTurnoverRateAsync()
                }
            };
        }
    }
}

