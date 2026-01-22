using TuckShop.Domain.Entities;

namespace TuckShop.Application.Interfaces
{
    public interface IOrderRepository
    {
        Task<Order> CreateOrderAsync(int userId, List<OrderItemDto> items);
        Task<IEnumerable<Order>> GetOrdersAsync();
        Task<IEnumerable<Order>> GetOrdersByUserAsync(int userId);
    }
}
