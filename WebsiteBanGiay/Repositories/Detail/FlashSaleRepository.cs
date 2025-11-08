using Microsoft.EntityFrameworkCore;
using WebsiteBanGiay.Entities;

namespace WebsiteBanGiay.Repositories.Detail
{
    public class FlashSaleRepository : IFlashSaleRepository
    {
        private readonly QuanLyBanGiayContext _context;

        public FlashSaleRepository(QuanLyBanGiayContext context)
        {
            _context = context;
        }

        public async Task<FlashSale?> GetByIdAsync(int id)
        {
            return await _context.FlashSales
                .Include(f => f.Product)
                .FirstOrDefaultAsync(f => f.Id == id);
        }

        public async Task<FlashSale?> GetByProductIdAsync(string productId)
        {
            var now = DateTime.UtcNow;
            return await _context.FlashSales
                .Include(f => f.Product)
                .Where(f => f.ProductId == productId && f.EndTime > now)
                .FirstOrDefaultAsync();
        }

        public async Task<List<FlashSale>> GetActiveFlashSalesAsync()
        {
            var now = DateTime.UtcNow;
            return await _context.FlashSales
                .Include(f => f.Product)
                .Where(f => f.EndTime > now)
                .OrderBy(f => f.EndTime)
                .ToListAsync();
        }

        public async Task<List<FlashSale>> GetAllFlashSalesAsync()
        {
            return await _context.FlashSales
                .Include(f => f.Product)
                .OrderByDescending(f => f.CreatedAt)
                .ToListAsync();
        }

        public async Task<FlashSale> AddAsync(FlashSale flashSale)
        {
            _context.FlashSales.Add(flashSale);
            await _context.SaveChangesAsync();
            return flashSale;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var flashSale = await _context.FlashSales.FindAsync(id);
            if (flashSale == null)
                return false;

            _context.FlashSales.Remove(flashSale);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<int> DeleteExpiredFlashSalesAsync()
        {
            var now = DateTime.UtcNow;
            var expiredFlashSales = await _context.FlashSales
                .Where(f => f.EndTime <= now)
                .ToListAsync();

            if (expiredFlashSales.Any())
            {
                _context.FlashSales.RemoveRange(expiredFlashSales);
                await _context.SaveChangesAsync();
            }

            return expiredFlashSales.Count;
        }
    }
}
