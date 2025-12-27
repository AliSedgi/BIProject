namespace BI.Application.DTO
{
    public class CustomerBehaviorDTO
    {
        public int NewCustomersCount { get; set; }    
        public double RetentionRate { get; set; }      
        public int AbandonedCartCount { get; set; }   
        public decimal LifetimeValue { get; set; }     
    }
}
