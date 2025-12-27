namespace BI.Domain
{
    public class CustomerSession
    {
        public int Id { get; set; }
        public int? CustomerId { get; set; }
        public Customer? Customer { get; set; }
        
        public DateTime SessionStart { get; set; }
        public DateTime? SessionEnd { get; set; }
        public int DurationInSeconds { get; set; } 
        
        public int PageViews { get; set; }
        public bool CartAbandoned { get; set; } 
        public int? AbandonedOrderId { get; set; } 
    }
}

