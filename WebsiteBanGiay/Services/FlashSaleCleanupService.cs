using Microsoft.EntityFrameworkCore;
using WebsiteBanGiay.Entities;
using WebsiteBanGiay.Repositories;

namespace WebsiteBanGiay.Services
{
    public class FlashSaleCleanupService : BackgroundService
    {
        private readonly IServiceProvider _serviceProvider;
        private readonly ILogger<FlashSaleCleanupService> _logger;
        private readonly TimeSpan _checkInterval = TimeSpan.FromMinutes(5); // Kiểm tra mỗi 5 phút

        public FlashSaleCleanupService(IServiceProvider serviceProvider, ILogger<FlashSaleCleanupService> logger)
        {
            _serviceProvider = serviceProvider;
            _logger = logger;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            _logger.LogInformation("FlashSale Cleanup Service started");

            while (!stoppingToken.IsCancellationRequested)
            {
                try
                {
                    await CleanupExpiredFlashSalesAsync(stoppingToken);
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Error occurred while cleaning up expired FlashSales");
                }

                // Chờ 5 phút trước khi kiểm tra lại
                await Task.Delay(_checkInterval, stoppingToken);
            }

            _logger.LogInformation("FlashSale Cleanup Service stopped");
        }

        private async Task CleanupExpiredFlashSalesAsync(CancellationToken cancellationToken)
        {
            using var scope = _serviceProvider.CreateScope();
            var flashSaleRepo = scope.ServiceProvider.GetRequiredService<IFlashSaleRepository>();

            var deletedCount = await flashSaleRepo.DeleteExpiredFlashSalesAsync();

            if (deletedCount > 0)
            {
                _logger.LogInformation($"Automatically deleted {deletedCount} expired FlashSale(s) at {DateTime.UtcNow}");
            }
        }
    }
}
