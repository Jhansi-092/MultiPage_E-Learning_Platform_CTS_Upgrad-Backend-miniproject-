using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace ELearningPlatform.Core.Entities
{
    public class Quiz
    {
        public int QuizId { get; set; }
        
        public int CourseId { get; set; }
        
        [Required]
        public string Title { get; set; }
        
        public Course Course { get; set; }
        
        public ICollection<Question> Questions { get; set; }
        public ICollection<Result> Results { get; set; }
    }
}
