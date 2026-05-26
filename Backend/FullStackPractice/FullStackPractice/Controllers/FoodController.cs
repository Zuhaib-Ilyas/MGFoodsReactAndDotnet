using FullStackPractice.Data;
using Microsoft.AspNetCore.Mvc;

namespace FullStackPractice.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FoodController : ControllerBase
    {

        private readonly FoodDbContext _foodDbContext;

        public FoodController(FoodDbContext temp)
        {
            _foodDbContext = temp;
        }


        [HttpGet(Name = "GetFoods")]
        public IEnumerable<MGFoods> Get()
        {
            var foods = _foodDbContext.Foods.ToList();

            return (foods);
        }
    }
}
