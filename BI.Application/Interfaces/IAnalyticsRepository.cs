using BI.Application.DTO;

namespace BI.Application.Interfaces
{
    public interface IAnalyticsRepository
    {

        Task<DashboardSummaryDTO> GetDashboardSummaryAsync();
        
 
        Task<ComprehensiveReportDTO> GetComprehensiveReportAsync(DateTime? startDate = null, DateTime? endDate = null);
    }
}

