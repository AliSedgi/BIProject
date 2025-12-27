namespace BI.Domain
{
    public class Inventory
    {
        public int Id { get; set; }
        public int ProductId { get; set; }
        public Product Product { get; set; }

        public int StockLevel { get; set; }
        public int ReorderLevel { get; set; } 
        public DateTime LastRestockDate { get; set; }
    }
}
