using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using WebsiteBanGiay.Services;
using WebsiteBanGiay.Models;
using Microsoft.AspNetCore.Authorization;

namespace WebsiteBanGiay.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrdersController : ControllerBase
    {
        private readonly IOrderService _orderService;
        private readonly ICheckoutService _checkoutService;

        public OrdersController(IOrderService orderService, ICheckoutService checkoutService)
        {
            _orderService = orderService;
            _checkoutService = checkoutService;
        }

        [HttpPost("buy")]
        public async Task<IActionResult> CreateOrder([FromBody] OrderRequestModel req, CancellationToken ct = default)
        {
            var result = await _orderService.CreateOrderAsync(req, ct);
            if (result.Success)
            {
                return Ok(result);
            }
            return BadRequest(result);
        }

        [HttpPost("buyToCart")]
        [Authorize] // Nếu cần authentication
        public async Task<ActionResult<CheckoutResultModel>> Checkout(
        [FromBody] CheckoutRequestModel req,
        CancellationToken ct)
        {
            var result = await _checkoutService.CheckoutAsync(req, ct);

            if (!result.Success)
                return BadRequest(result);

            return Ok(result);
        }
    }
}
