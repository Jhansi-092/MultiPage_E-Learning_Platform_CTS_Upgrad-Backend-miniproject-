using System;
using System.ComponentModel.DataAnnotations;

namespace ELearningPlatform.Core.DTOs.Course
{
    public class CourseCreateDto
    {
        [Required]
        [MaxLength(300)]
        public string Title { get; set; }
        
        public string Description { get; set; }
        
        [Required]
        public int CreatedBy { get; set; }
    }

    public class CourseUpdateDto
    {
        [Required]
        [MaxLength(300)]
        public string Title { get; set; }
        
        public string Description { get; set; }
    }

    public class CourseResponseDto
    {
        public int CourseId { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public DateTime CreatedAt { get; set; }
        public string CreatorName { get; set; }
    }
}
