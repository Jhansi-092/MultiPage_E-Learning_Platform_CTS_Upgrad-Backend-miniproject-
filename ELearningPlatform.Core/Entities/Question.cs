using System.ComponentModel.DataAnnotations;

namespace ELearningPlatform.Core.Entities
{
    public class Question
    {
        public int QuestionId { get; set; }
        
        public int QuizId { get; set; }
        
        [Required]
        public string QuestionText { get; set; }
        
        public string OptionA { get; set; }
        public string OptionB { get; set; }
        public string OptionC { get; set; }
        public string OptionD { get; set; }
        
        [Required]
        public string CorrectAnswer { get; set; } // "A", "B", "C", or "D"
        
        public Quiz Quiz { get; set; }
    }
}
