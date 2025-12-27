namespace BI.Application.DTO
{
    public class StockStatusDTO
    {
        public string ProductName { get; set; }
        public int CurrentStock { get; set; }
        public string Status { get; set; } 
        public double TurnoverRate { get; set; } 
    }
}
