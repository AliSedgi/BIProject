namespace BI.Application.DTO
{
    public class FinancialSummaryDTO
    {
        public decimal TotalIncome { get; set; }
        public decimal TotalExpenses { get; set; }
        public decimal NetCashFlow { get; set; }
        public double GrowthPercentage { get; set; } // رشد نسبت به ماه قبل
    }
}
