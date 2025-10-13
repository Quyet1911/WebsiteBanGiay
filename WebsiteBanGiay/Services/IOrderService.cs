using WebsiteBanGiay.Models;

namespace WebsiteBanGiay.Services
{
    public interface IOrderService
    {
        Task<OrderResponseModel> CreateOrderAsync(OrderRequestModel req, CancellationToken ct = default);
    }
}
