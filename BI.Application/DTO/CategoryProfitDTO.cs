namespace BI.Application.DTO
{
    public class CategoryProfitDTO
    {
        public string CategoryName { get; set; }
        public decimal TotalRevenue { get; set; }
        public decimal TotalCost { get; set; }
        public decimal ProfitMargin { get; set; } 
    }
}
