namespace BI.Application.DTO
{
    public class CustomerRecommendationDTO
    {
        public int CustomerId { get; set; }
        public string CustomerName { get; set; }
        public string FavoriteCategory { get; set; }
        public List<int> RecommendedProductIds { get; set; }
        public string RecommendationReason { get; set; }
    }

    public class DashboardSummaryDTO
    {
        // Sales
        public decimal TodayRevenue { get; set; }
        public decimal ThisWeekRevenue { get; set; }
        public decimal ThisMonthRevenue { get; set; }
        
        // Customers
        public int TotalCustomers { get; set; }
        public double RetentionRate { get; set; }
        public double CartAbandonmentRate { get; set; }
        
        // Products
        public int TotalProducts { get; set; }
        public int LowStockProducts { get; set; }
        
        // Financial
        public decimal TotalProfit { get; set; }
        public decimal TotalExpenses { get; set; }
    }

    public class ComprehensiveReportDTO
    {
        public SalesSummaryDTO Sales { get; set; }
        public CustomerSummaryDTO Customers { get; set; }
        public ProductSummaryDTO Products { get; set; }
        public FinancialSummaryDTO Financial { get; set; }
        public InventorySummaryDTO Inventory { get; set; }
    }

    public class SalesSummaryDTO
    {
        public decimal TotalRevenue { get; set; }
        public decimal TotalProfit { get; set; }
        public int TotalOrders { get; set; }
        public decimal AverageBasketValue { get; set; }
        public List<DailySalesDTO> DailySales { get; set; }
    }

    public class CustomerSummaryDTO
    {
        public int TotalCustomers { get; set; }
        public double RetentionRate { get; set; }
        public double CartAbandonmentRate { get; set; }
        public double AverageTimeOnSite { get; set; }
        public List<PeakTimeDTO> PeakHours { get; set; }
    }

    public class ProductSummaryDTO
    {
        public int TotalProducts { get; set; }
        public List<TopSellingProductDTO> TopSelling { get; set; }
        public List<LowSellingProductDTO> LowSelling { get; set; }
        public List<CategoryProfitDTO> CategoryProfits { get; set; }
    }

    public class InventorySummaryDTO
    {
        public int TotalAvailableProducts { get; set; }
        public int LowStockCount { get; set; }
        public List<StockStatusDTO> LowStockProducts { get; set; }
        public List<ProductTurnoverDTO> TurnoverRates { get; set; }
    }

    public class FinancialTransactionDTO
    {
        public int Id { get; set; }
        public decimal Amount { get; set; }
        public string Type { get; set; }
        public string Description { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}

