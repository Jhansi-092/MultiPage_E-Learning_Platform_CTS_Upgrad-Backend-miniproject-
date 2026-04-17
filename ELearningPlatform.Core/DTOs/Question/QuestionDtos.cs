using System.ComponentModel.DataAnnotations;

namespace ELearningPlatform.Core.DTOs.Question
{
    public class QuestionCreateDto
    {
        [Required]
        public int QuizId { get; set; }
        
        [Required]
        public string QuestionText { get; set; }
        
        [Required]
        public string OptionA { get; set; }
        [Required]
        public string OptionB { get; set; }
        [Required]
        public string OptionC { get; set; }
        [Required]
        public string OptionD { get; set; }
        
        [Required]
        [RegularExpression("^[A-D]$")]
        public string CorrectAnswer { get; set; }
    }

    public class QuestionResponseDto
    {
        public int QuestionId { get; set; }
        public int QuizId { get; set; }
        public string QuestionText { get; set; }
        public string OptionA { get; set; }
        public string OptionB { get; set; }
        public string OptionC { get; set; }
        public string OptionD { get; set; }
        public string CorrectAnswer { get; set; }
    }
}
