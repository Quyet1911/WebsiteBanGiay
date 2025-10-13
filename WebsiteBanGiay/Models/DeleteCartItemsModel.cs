namespace WebsiteBanGiay.Models
{
    public class DeleteCartItemsModel
    {
        public int customerId { get; set; }
        public List<string> ProductIds { get; set; } = new();
    }
}
