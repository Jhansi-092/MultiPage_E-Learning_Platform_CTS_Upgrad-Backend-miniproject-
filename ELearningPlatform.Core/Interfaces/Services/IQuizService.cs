using System.Collections.Generic;
using System.Threading.Tasks;
using ELearningPlatform.Core.DTOs.Question;
using ELearningPlatform.Core.DTOs.Quiz;
using ELearningPlatform.Core.DTOs.Result;

namespace ELearningPlatform.Core.Interfaces.Services
{
    public interface IQuizService
    {
        Task<IEnumerable<QuizResponseDto>> GetQuizzesByCourseAsync(int courseId);
        Task<QuizResponseDto> GetQuizByIdAsync(int id);
        Task<IEnumerable<QuestionResponseDto>> GetQuestionsForQuizAsync(int quizId);
        Task<QuizResponseDto> CreateQuizAsync(QuizCreateDto dto);
        Task<QuestionResponseDto> AddQuestionAsync(QuestionCreateDto dto);
        Task<ResultResponseDto> SubmitQuizAsync(int quizId, QuizSubmitDto dto);
    }
}
