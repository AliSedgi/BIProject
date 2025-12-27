namespace BI.Application.DTO
{
    public class TopSellingProductDTO
    {
        public int ProductId { get; set; }
        public string ProductName { get; set; }
        public int TotalQuantitySold { get; set; }
        public decimal TotalRevenue { get; set; }
    }
    public class CustomerKpiDTO
    {
        public int TotalCustomers { get; set; }          
        public double RetentionRate { get; set; }        
        public decimal AverageLTV { get; set; }         
        public int NewCustomersThisMonth { get; set; }   
        public int ChurnRiskCount { get; set; }          
        public decimal TopCustomerRevenue { get; set; }  
        public decimal AverageOrderValue { get; set; }      
        public double ActiveCustomerPercentage { get; set; } 
        public string VIPCustomerName { get; set; }         
        public int CustomersWithNoOrders { get; set; }      
    }

    public class CustomerAnalyticsDTO
    {
        public double RetentionRate { get; set; }      
        public decimal AverageBasketValue { get; set; }   
        public List<PeakTimeDTO> PeakShoppingHours { get; set; } 
        public List<BuyingPatternDTO> BuyingPatterns { get; set; } 
    }

    public class PeakTimeDTO { public int Hour { get; set; } public int OrderCount { get; set; } }
    public class BuyingPatternDTO
    {
        public string PatternName { get; set; }
        public int Frequency { get; set; }

    }
    public class CustomerBehaviorAnalysisDTO
    {
        public double RetentionRate { get; set; }         
        public decimal AverageBasketValue { get; set; }      
        public List<PeakTimeDTO> PeakHours { get; set; }    
        public List<CustomerGrowthDTO> GrowthRate { get; set; } 
    }


    
    public class CustomerGrowthDTO
    {
        public string Period { get; set; }
        public int NewCustomers { get; set; }
    }
}
