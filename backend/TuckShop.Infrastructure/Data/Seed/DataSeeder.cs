using TuckShop.Domain.Entities;
using TuckShop.Infrastructure.Data;

namespace TuckShop.Infrastructure.Data.Seed
{
    public static class DataSeeder
    {
        public static void Seed(TuckShopDbContext context)
        {
            if (!context.Roles.Any())
            {
                context.Roles.AddRange(
                    new Role { Name = "Admin" },
                    new Role { Name = "Staff" },
                    new Role { Name = "Customer" }
                );
            }

            if (!context.Categories.Any())
            {
                context.Categories.AddRange(
                    new Category { Name = "Snacks", Description = "Chips, sweets, biscuits" },
                    new Category { Name = "Drinks", Description = "Cold and hot beverages" }
                );
            }

            if (!context.Products.Any())
            {
                context.Products.AddRange(
                    new Product
                    {
                        Name = "Lays Chips",
                        Price = 15.00m,
                        StockQuantity = 100,
                        CategoryId = 1
                    },
                    new Product
                    {
                        Name = "Coca Cola",
                        Price = 12.50m,
                        StockQuantity = 80,
                        CategoryId = 2
                    }
                );
            }

            context.SaveChanges();
        }
    }
}
