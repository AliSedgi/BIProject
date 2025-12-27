using BI.Application.DTO;
using BI.Application.Interfaces;
using BI.Domain;
using BI.Infrastructure.Context;
using Microsoft.EntityFrameworkCore;
using System.Transactions;

namespace BI.Infrastructure.Repositories;

public class BIReportRepository : IBIReportRepository
{
    private readonly BIContext _context;

    public BIReportRepository(BIContext context)
    {
        _context = context;
    }


    public async Task<List<MonthlySalesDTO>> GetMonthlySalesPerformanceAsync()
    {
        return await _context.Orders
            .AsNoTracking()
            // .Where(o => o.Status == 2) // این خط را کامنت کنید تا همه سفارش‌ها را ببیند
            .GroupBy(o => new { o.CreatedAt.Year, o.CreatedAt.Month })
            .Select(g => new MonthlySalesDTO
            {
                Year = g.Key.Year,
                Month = g.Key.Month,
                Revenue = g.Sum(o => o.TotalAmount),
                TotalOrders = g.Count(),
                NetProfit = g.SelectMany(o => o.OrderItems)
                             .Sum(oi => (oi.PriceAtPurchase - oi.CostAtPurchase) * oi.Quantity)
            })
            .ToListAsync();
    }

    public async Task<List<CategoryProfitDTO>> GetCategoryProfitAnalysisAsync()
    {
        return await _context.OrderItems
            .AsNoTracking()
            .GroupBy(oi => oi.Product.Category.Name)
            .Select(g => new CategoryProfitDTO
            {
                CategoryName = g.Key,
                TotalRevenue = g.Sum(oi => oi.PriceAtPurchase * oi.Quantity),
                TotalCost = g.Sum(oi => oi.CostAtPurchase * oi.Quantity),
                ProfitMargin = g.Sum(oi => oi.PriceAtPurchase * oi.Quantity) != 0
                    ? (g.Sum(oi => (oi.PriceAtPurchase - oi.CostAtPurchase) * oi.Quantity) / g.Sum(oi => oi.PriceAtPurchase * oi.Quantity)) * 100
                    : 0
            })
            .ToListAsync();
    }

    public async Task<CustomerBehaviorDTO> GetCustomerBehaviorMetricsAsync()
    {
        var totalCustomers = await _context.Customers.CountAsync();
        var returningCustomers = await _context.Customers
            .CountAsync(c => c.Orders.Count(o => o.Status == 2) > 1);

        return new CustomerBehaviorDTO
        {
            NewCustomersCount = await _context.Customers.CountAsync(c => c.CreatedAt >= DateTime.UtcNow.AddMonths(-1)),
            RetentionRate = totalCustomers > 0 ? (double)returningCustomers / totalCustomers * 100 : 0,
            AbandonedCartCount = await _context.Orders.CountAsync(o => o.Status == 5),
            LifetimeValue = await _context.Orders.Where(o => o.Status == 2).AverageAsync(o => (decimal?)o.TotalAmount) ?? 0
        };
    }

    public async Task<List<StockStatusDTO>> GetInventoryAlertsAsync()
    {
        return await _context.Products
            .AsNoTracking()
            .Select(p => new StockStatusDTO
            {
                ProductName = p.Name,
                CurrentStock = p.Inventory.StockLevel,
                Status = p.Inventory.StockLevel <= p.Inventory.ReorderLevel ? "بحرانی" : "مناسب",
                TurnoverRate = (double)p.OrderItems.Sum(oi => oi.Quantity) / (p.Inventory.StockLevel + 1)
            })
            .OrderByDescending(x => x.TurnoverRate)
            .ToListAsync();
    }

    public async Task<List<TopSellingProductDTO>> GetTopSellingProductsAsync(int count)
    {
        return await _context.OrderItems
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
    public async Task<FinancialSummaryDTO> GetFinancialSummaryAsync(DateTime startDate, DateTime endDate)
    {
        var totalSales = await _context.Orders
             .Where(o => o.Status == 2 && o.CreatedAt >= startDate && o.CreatedAt <= endDate)
             .SumAsync(o => o.TotalAmount);

        var totalExpenses = await _context.Transactions
            .Where(t => t.Type == (int)TransactionType.Expense && t.CreatedAt >= startDate && t.CreatedAt <= endDate)
            .SumAsync(t => t.Amount);

        return new FinancialSummaryDTO
        {
            TotalIncome = totalSales,
            TotalExpenses = totalExpenses,
            NetCashFlow = totalSales - totalExpenses
        };
    }
    public async Task<List<FinancialTransaction>> GetTransactionsAsync(int? type, DateTime? startDate, DateTime? endDate)
    {
        var query = _context.Transactions.AsNoTracking().AsQueryable();

        if (type.HasValue)
            query = query.Where(t => t.Type == type.Value);

        if (startDate.HasValue)
            query = query.Where(t => t.CreatedAt >= startDate.Value);

        if (endDate.HasValue)
            query = query.Where(t => t.CreatedAt <= endDate.Value);

        return await query.OrderByDescending(t => t.CreatedAt).ToListAsync();
    }

    public async Task<object> GetFinancialSummaryAsync()
    {
        var income = await _context.Transactions
            .Where(t => t.Type == (int)TransactionType.Income)
            .SumAsync(t => t.Amount);

        var expenses = await _context.Transactions
            .Where(t => t.Type == (int)TransactionType.Expense)
            .SumAsync(t => t.Amount);

        return new
        {
            TotalIncome = income,
            TotalExpenses = expenses,
            Balance = income - expenses,
            ProfitMargin = income > 0 ? ((income - expenses) / income) * 100 : 0
        };
    }

    Task<List<Transaction>> IBIReportRepository.GetTransactionsAsync(int? type, DateTime? startDate, DateTime? endDate)
    {
        throw new NotImplementedException();
    }



    
    public async Task<CustomerKpiDTO> GetCustomerKpisAsync()
    {
        var customers = await _context.Customers
            .Include(c => c.Orders)
            .ToListAsync();

        var totalCustomers = customers.Count;

        var activeCustomers = customers.Where(c => c.Orders.Any(o => o.Status == 2)).ToList();

        var vipCustomer = customers
            .Select(c => new { c.FullName, TotalSpent = c.Orders.Where(o => o.Status == 2).Sum(o => o.TotalAmount) })
            .OrderByDescending(x => x.TotalSpent)
            .FirstOrDefault();

        var totalRevenue = customers.SelectMany(c => c.Orders).Where(o => o.Status == 2).Sum(o => o.TotalAmount);
        var totalOrdersCount = customers.SelectMany(c => c.Orders).Count(o => o.Status == 2);

        return new CustomerKpiDTO
        {
            TotalCustomers = totalCustomers,

            RetentionRate = totalCustomers > 0
                ? (double)customers.Count(c => c.Orders.Count(o => o.Status == 2) > 1) / totalCustomers * 100
                : 0,

            AverageLTV = totalCustomers > 0 ? totalRevenue / totalCustomers : 0,

            NewCustomersThisMonth = customers.Count(c => c.CreatedAt >= DateTime.UtcNow.AddDays(-30)),

            AverageOrderValue = totalOrdersCount > 0 ? totalRevenue / totalOrdersCount : 0,

            ActiveCustomerPercentage = totalCustomers > 0 ? (double)activeCustomers.Count / totalCustomers * 100 : 0,

            VIPCustomerName = vipCustomer?.FullName ?? "N/A",

            CustomersWithNoOrders = totalCustomers - activeCustomers.Count
        };
    }
}