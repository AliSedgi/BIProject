namespace BI.Domain
{
    public class Product
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string SKU { get; set; } 
        public decimal UnitPrice { get; set; }
        public decimal CostPrice { get; set; } 

        public int CategoryId { get; set; }
        public Category Category { get; set; }

        public ICollection<OrderItem> OrderItems { get; set; }
        public Inventory Inventory { get; set; }
    }
}
