using Microsoft.EntityFrameworkCore;
using TuckShop.Application.Interfaces;
using TuckShop.Domain.Entities;
using TuckShop.Infrastructure.Data;

namespace TuckShop.Infrastructure.Repositories
{
    public class OrderRepository : IOrderRepository
    {
        private readonly TuckShopDbContext _context;

        public OrderRepository(TuckShopDbContext context)
        {
            _context = context;
        }

        // CREATE ORDER
        public async Task<Order> CreateOrderAsync(int userId, List<OrderItemDto> itemsDto)
        {
            decimal total = 0;
            var orderItems = new List<OrderItem>();

            foreach (var dto in itemsDto)
            {
                var product = await _context.Products.FindAsync(dto.ProductId);
                if (product == null || product.StockQuantity < dto.Quantity)
                    throw new Exception($"Insufficient stock for product {dto.ProductId}");

                product.StockQuantity -= dto.Quantity;

                orderItems.Add(new OrderItem
                {
                    ProductId = dto.ProductId,
                    Quantity = dto.Quantity,
                    Price = product.Price
                });

                total += product.Price * dto.Quantity;
            }

            var order = new Order
            {
                UserId = userId,
                OrderDate = DateTime.UtcNow,
                TotalAmount = total,
                OrderItems = orderItems
            };

            _context.Orders.Add(order);
            await _context.SaveChangesAsync();

            return order;
        }

        // GET ALL ORDERS (for admin)
        public async Task<IEnumerable<Order>> GetOrdersAsync()
        {
            return await _context.Orders
                .Include(o => o.User)
                .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.Product)
                .AsNoTracking()
                .ToListAsync();
        }

        // GET ORDERS BY USER
        public async Task<IEnumerable<Order>> GetOrdersByUserAsync(int userId)
        {
            return await _context.Orders
                .Where(o => o.UserId == userId)
                .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.Product)
                .AsNoTracking()
                .ToListAsync();
        }
    }
}
