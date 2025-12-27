namespace BI.Domain
{
    public class FinancialTransaction
    {
        public int Id { get; set; }
        public decimal Amount { get; set; }
        public int Type { get; set; } 
        public string Description { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public int? OrderId { get; set; }
    }
    public enum TransactionType
    {
        Income = 1, 
        Expense = 2, 
        Tax = 3,    
        Refund = 4   
    }
}
