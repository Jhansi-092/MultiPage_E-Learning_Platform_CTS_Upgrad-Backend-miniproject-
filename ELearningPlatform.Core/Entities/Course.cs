using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace ELearningPlatform.Core.Entities
{
    public class Course
    {
        public int CourseId { get; set; }
        
        [Required]
        [MaxLength(300)]
        public string Title { get; set; }
        
        public string Description { get; set; }
        
        public int CreatedBy { get; set; }
        
        public DateTime CreatedAt { get; set; }
        
        public User Creator { get; set; }
        
        public ICollection<Lesson> Lessons { get; set; }
        public ICollection<Quiz> Quizzes { get; set; }
    }
}
