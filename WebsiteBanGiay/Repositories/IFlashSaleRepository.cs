using WebsiteBanGiay.Entities;

namespace WebsiteBanGiay.Repositories
{
    public interface IFlashSaleRepository
    {
        Task<FlashSale?> GetByIdAsync(int id);
        Task<FlashSale?> GetByProductIdAsync(string productId);
        Task<List<FlashSale>> GetActiveFlashSalesAsync();
        Task<List<FlashSale>> GetAllFlashSalesAsync();
        Task<FlashSale> AddAsync(FlashSale flashSale);
        Task<bool> DeleteAsync(int id);
        Task<int> DeleteExpiredFlashSalesAsync();
    }
}
