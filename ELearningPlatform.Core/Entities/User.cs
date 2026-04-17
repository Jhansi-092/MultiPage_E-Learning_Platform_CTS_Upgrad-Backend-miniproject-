using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace ELearningPlatform.Core.Entities
{
    public class User
    {
        public int UserId { get; set; }
        
        [Required]
        [MaxLength(200)]
        public string FullName { get; set; }
        
        [Required]
        [MaxLength(255)]
        public string Email { get; set; }
        
        [Required]
        [MaxLength(500)]
        public string PasswordHash { get; set; }
        
        public DateTime CreatedAt { get; set; }
        
        public ICollection<Course> Courses { get; set; }
        public ICollection<Result> Results { get; set; }
    }
}
