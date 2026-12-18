using System.ComponentModel.DataAnnotations.Schema;

namespace Backend.Models
{
    [Table("BloodStock", Schema = "dbo")]
    public class BloodStock
    {
        public int BloodStockId { get; set; }
        public string BloodGroup { get; set; }
        public string Quantity { get; set; }
    }
}
