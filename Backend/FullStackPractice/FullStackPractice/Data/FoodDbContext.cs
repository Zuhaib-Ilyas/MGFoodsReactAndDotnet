using Microsoft.EntityFrameworkCore;

namespace FullStackPractice.Data
{
    public class FoodDbContext : DbContext
    {
        public FoodDbContext(DbContextOptions options) : base(options)
        {
        }

        public DbSet<MGFoods> Foods { get; set; }
    }
}
