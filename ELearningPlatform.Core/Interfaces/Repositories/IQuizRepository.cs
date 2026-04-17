using System.Collections.Generic;
using System.Threading.Tasks;
using ELearningPlatform.Core.Entities;

namespace ELearningPlatform.Core.Interfaces.Repositories
{
    public interface IQuizRepository : IGenericRepository<Quiz>
    {
        Task<Quiz?> GetQuizWithQuestionsAsync(int quizId);
        Task<IEnumerable<Quiz>> GetQuizzesByCourseAsync(int courseId);
    }
}
