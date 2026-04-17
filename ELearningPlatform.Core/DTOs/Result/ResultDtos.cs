using System;

namespace ELearningPlatform.Core.DTOs.Result
{
    public class ResultResponseDto
    {
        public int ResultId { get; set; }
        public int UserId { get; set; }
        public int QuizId { get; set; }
        public int CourseId { get; set; }
        public int Score { get; set; }
        public DateTime AttemptDate { get; set; }
        public string QuizTitle { get; set; }
        public string CourseTitle { get; set; }
    }
}
