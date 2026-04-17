using System.ComponentModel.DataAnnotations;

namespace ELearningPlatform.Core.DTOs.Lesson
{
    public class LessonCreateDto
    {
        [Required]
        public int CourseId { get; set; }
        
        [Required]
        public string Title { get; set; }
        
        public string Content { get; set; }
        
        [Required]
        public int OrderIndex { get; set; }
    }

    public class LessonUpdateDto
    {
        [Required]
        public string Title { get; set; }
        
        public string Content { get; set; }
        
        [Required]
        public int OrderIndex { get; set; }
    }

    public class LessonResponseDto
    {
        public int LessonId { get; set; }
        public int CourseId { get; set; }
        public string Title { get; set; }
        public string Content { get; set; }
        public int OrderIndex { get; set; }
    }
}
