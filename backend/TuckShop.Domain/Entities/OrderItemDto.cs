public class OrderItemDto
{
    // Input
    public int ProductId { get; set; }
    public int Quantity { get; set; }

    // Output
    public int Id { get; set; }
    public string ProductName { get; set; } = "";
    public decimal Price { get; set; }
}