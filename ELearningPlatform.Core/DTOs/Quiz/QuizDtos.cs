using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace ELearningPlatform.Core.DTOs.Quiz
{
    public class QuizCreateDto
    {
        [Required]
        public int CourseId { get; set; }
        
        [Required]
        public string Title { get; set; }
    }

    public class QuizResponseDto
    {
        public int QuizId { get; set; }
        public int CourseId { get; set; }
        public string Title { get; set; }
        public int QuestionCount { get; set; }
    }

    public class QuizSubmitDto
    {
        [Required]
        public int UserId { get; set; }
        
        [Required]
        public List<QuizAnswerDto> Answers { get; set; }
    }

    public class QuizAnswerDto
    {
        [Required]
        public int QuestionId { get; set; }
        
        [Required]
        public string SelectedAnswer { get; set; }
    }
}
