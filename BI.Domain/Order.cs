namespace BI.Domain
{
    public class Order
    {
        public int Id { get; set; }
        public int CustomerId { get; set; }
        public Customer Customer { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public decimal TotalAmount { get; set; } 
        public decimal TotalDiscount { get; set; } 
        public decimal DiscountPercentage { get; set; } 
        public int Status { get; set; } 

        public ICollection<OrderItem> OrderItems { get; set; }
    }

    public enum OrderStatus
    {
        Pending = 1,
        Paid = 2,
        Cancelled = 3,
        Abandoned = 5
    }
}
