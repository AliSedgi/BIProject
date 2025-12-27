using BI.Application.DTO;
using BI.Application.Interfaces;
using BI.Domain;
using BI.Infrastructure.Context;
using Microsoft.EntityFrameworkCore;

namespace BI.Infrastructure.Repositories
{
    public class FinancialRepository : IFinancialRepository
    {
        private readonly BIContext _context;

        public FinancialRepository(BIContext context)
        {
            _context = context;
        }

        public async Task<FinancialSummaryDTO> GetFinancialSummaryAsync(DateTime? startDate = null, DateTime? endDate = null)
        {
            var ordersQuery = _context.Orders
                .Include(o => o.OrderItems)
                .Where(o => o.Status == (int)OrderStatus.Paid)
                .AsQueryable();

            var transactionsQuery = _context.Transactions.AsQueryable();

            if (startDate.HasValue)
            {
                ordersQuery = ordersQuery.Where(o => o.CreatedAt >= startDate.Value);
                transactionsQuery = transactionsQuery.Where(t => t.CreatedAt >= startDate.Value);
            }

            if (endDate.HasValue)
            {
                ordersQuery = ordersQuery.Where(o => o.CreatedAt <= endDate.Value);
                transactionsQuery = transactionsQuery.Where(t => t.CreatedAt <= endDate.Value);
            }

            var totalRevenue = await ordersQuery.SumAsync(o => o.TotalAmount);
            var totalProfit = await ordersQuery
                .SelectMany(o => o.OrderItems)
                .SumAsync(oi => (oi.PriceAtPurchase - oi.CostAtPurchase) * oi.Quantity);
            var totalExpenses = await transactionsQuery
                .Where(t => t.Type == (int)TransactionType.Expense)
                .SumAsync(t => t.Amount);

            // Calculate growth percentage (compare with previous period)
            var previousPeriodRevenue = 0m;
            if (startDate.HasValue && endDate.HasValue)
            {
                var periodLength = (endDate.Value - startDate.Value).Days;
                var previousStart = startDate.Value.AddDays(-periodLength);
                var previousEnd = startDate.Value;
                previousPeriodRevenue = await _context.Orders
                    .Where(o => o.Status == (int)OrderStatus.Paid && o.CreatedAt >= previousStart && o.CreatedAt < previousEnd)
                    .SumAsync(o => o.TotalAmount);
            }

            return new FinancialSummaryDTO
            {
                TotalIncome = totalRevenue,
                TotalExpenses = totalExpenses,
                NetCashFlow = totalRevenue - totalExpenses,
                GrowthPercentage = previousPeriodRevenue > 0 
                    ? (double)((totalRevenue - previousPeriodRevenue) / previousPeriodRevenue) * 100 
                    : 0
            };
        }

        public async Task<decimal> GetTotalRevenueAsync(DateTime? startDate = null, DateTime? endDate = null)
        {
            var query = _context.Orders
                .Where(o => o.Status == (int)OrderStatus.Paid)
                .AsQueryable();

            if (startDate.HasValue)
                query = query.Where(o => o.CreatedAt >= startDate.Value);

            if (endDate.HasValue)
                query = query.Where(o => o.CreatedAt <= endDate.Value);

            return await query.SumAsync(o => o.TotalAmount);
        }

        public async Task<decimal> GetTotalProfitAsync(DateTime? startDate = null, DateTime? endDate = null)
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
                .SelectMany(o => o.OrderItems)
                .SumAsync(oi => (oi.PriceAtPurchase - oi.CostAtPurchase) * oi.Quantity);
        }

        public async Task<decimal> GetTotalExpensesAsync(DateTime? startDate = null, DateTime? endDate = null)
        {
            var query = _context.Transactions
                .Where(t => t.Type == (int)TransactionType.Expense)
                .AsQueryable();

            if (startDate.HasValue)
                query = query.Where(t => t.CreatedAt >= startDate.Value);

            if (endDate.HasValue)
                query = query.Where(t => t.CreatedAt <= endDate.Value);

            return await query.SumAsync(t => t.Amount);
        }

        public async Task<List<FinancialTransactionDTO>> GetFinancialTransactionsAsync(int? type = null, DateTime? startDate = null, DateTime? endDate = null)
        {
            var query = _context.Transactions.AsQueryable();

            if (type.HasValue)
                query = query.Where(t => t.Type == type.Value);

            if (startDate.HasValue)
                query = query.Where(t => t.CreatedAt >= startDate.Value);

            if (endDate.HasValue)
                query = query.Where(t => t.CreatedAt <= endDate.Value);

            return await query
                .OrderByDescending(t => t.CreatedAt)
                .Select(t => new FinancialTransactionDTO
                {
                    Id = t.Id,
                    Amount = t.Amount,
                    Type = ((TransactionType)t.Type).ToString(),
                    Description = t.Description,
                    CreatedAt = t.CreatedAt
                })
                .ToListAsync();
        }
    }
}

