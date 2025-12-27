using Microsoft.VisualBasic;
using System.IO.Pipelines;

namespace BI.Application.DTO
{
    public class MonthlySalesDTO
    {
        public int Year { get; set; }
        public int Month { get; set; }
        public decimal Revenue { get; set; }      
        public decimal NetProfit { get; set; }
        public int TotalOrders { get; set; }     
        public decimal AverageOrderValue => TotalOrders > 0 ? Revenue / TotalOrders : 0;
    }
}
