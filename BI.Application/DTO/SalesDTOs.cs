namespace BI.Application.DTO
{
    public class DailySalesDTO
    {
        public DateTime Date { get; set; }
        public decimal Revenue { get; set; }
        public decimal Profit { get; set; }
        public int OrderCount { get; set; }
        public decimal AverageOrderValue { get; set; }
    }

    public class WeeklySalesDTO
    {
        public int Year { get; set; }
        public int Week { get; set; }
        public DateTime WeekStart { get; set; }
        public DateTime WeekEnd { get; set; }
        public decimal Revenue { get; set; }
        public decimal Profit { get; set; }
        public int OrderCount { get; set; }
        public decimal AverageOrderValue { get; set; }
    }

    public class PurchaseCountDTO
    {
        public string Period { get; set; }
        public DateTime PeriodStart { get; set; }
        public DateTime PeriodEnd { get; set; }
        public int PurchaseCount { get; set; }
        public decimal TotalRevenue { get; set; }
    }

    public class SalesComparisonDTO
    {
        public string ComparisonType { get; set; } 
        public string Period1Label { get; set; }
        public string Period2Label { get; set; }
        public decimal Period1Revenue { get; set; }
        public decimal Period2Revenue { get; set; }
        public decimal Period1Profit { get; set; }
        public decimal Period2Profit { get; set; }
        public double RevenueGrowthPercentage { get; set; }
        public double ProfitGrowthPercentage { get; set; }
    }

    public class DiscountImpactDTO
    {
        public decimal DiscountPercentage { get; set; }
        public int OrderCount { get; set; }
        public decimal TotalRevenue { get; set; }
        public decimal TotalProfit { get; set; }
        public decimal AverageOrderValue { get; set; }
        public double ProfitMargin { get; set; }
    }
}

