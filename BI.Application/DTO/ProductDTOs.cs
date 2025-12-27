namespace BI.Application.DTO
{
    public class ProductStockAlertDTO
    {
        public int ProductId { get; set; }
        public string ProductName { get; set; }
        public int CurrentStock { get; set; }
        public int ReorderLevel { get; set; }
        public string Status { get; set; }
    }

    public class LowSellingProductDTO
    {
        public int ProductId { get; set; }
        public string ProductName { get; set; }
        public int TotalQuantitySold { get; set; }
        public decimal TotalRevenue { get; set; }
    }

    public class ProductProfitDTO
    {
        public int ProductId { get; set; }
        public string ProductName { get; set; }
        public decimal TotalRevenue { get; set; }
        public decimal TotalCost { get; set; }
        public decimal Profit { get; set; }
        public decimal ProfitMargin { get; set; }
    }

    public class ProductTurnoverDTO
    {
        public int ProductId { get; set; }
        public string ProductName { get; set; }
        public int CurrentStock { get; set; }
        public int TotalSold { get; set; }
        public double TurnoverRate { get; set; }
        public int DaysToSellOut { get; set; } 
    }
}

