using WebsiteBanGiay.Models;

namespace WebsiteBanGiay.Services
{
    public interface ICheckoutService
    {
        Task<CheckoutResultModel> CheckoutAsync(CheckoutRequestModel req, CancellationToken ct = default);
    }
}
