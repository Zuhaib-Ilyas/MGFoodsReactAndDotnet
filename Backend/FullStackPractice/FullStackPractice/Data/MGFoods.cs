using System.ComponentModel.DataAnnotations;

namespace FullStackPractice.Data
{
    public class MGFoods
    {
        [Key]
        public int FoodId { get; set; }
        [Required]
        public string EventName { get; set; }
        [Required]
        public string VendorName { get; set; }
        [Required]
        public int FoodRating { get; set; }
    }
}
