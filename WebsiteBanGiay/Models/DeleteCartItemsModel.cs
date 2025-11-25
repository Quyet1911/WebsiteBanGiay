namespace WebsiteBanGiay.Models
{
    public class CartItemDeleteItem
    {
        // Sửa int thành string
        public string ProductId { get; set; } 
        public string Size { get; set; } = "";
    }

    public class DeleteCartItemsModel
    {
        public int customerId { get; set; }
        public List<CartItemDeleteItem> Items { get; set; } = new();
    }
}