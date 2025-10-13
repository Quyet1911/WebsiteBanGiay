using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using WebsiteBanGiay.Services;
using WebsiteBanGiay.Models;

namespace WebsiteBanGiay.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrdersController : ControllerBase
    {
        private readonly IOrderService _orderService;
        public OrdersController(IOrderService orderService)
        {
            _orderService = orderService;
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
    }
}
