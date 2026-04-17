using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ELearningPlatform.Core.Entities;
using ELearningPlatform.Core.Interfaces.Repositories;
using ELearningPlatform.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace ELearningPlatform.Infrastructure.Repositories
{
    public class QuizRepository : GenericRepository<Quiz>, IQuizRepository
    {
        public QuizRepository(AppDbContext context) : base(context)
        {
        }

        public async Task<Quiz?> GetQuizWithQuestionsAsync(int quizId)
        {
            return await _dbSet
                .Include(q => q.Questions)
                .AsNoTracking()
                .FirstOrDefaultAsync(q => q.QuizId == quizId);
        }

        public async Task<IEnumerable<Quiz>> GetQuizzesByCourseAsync(int courseId)
        {
            return await _dbSet
                .Include(q => q.Questions)
                .Where(q => q.CourseId == courseId)
                .AsNoTracking()
                .ToListAsync();
        }
    }
}
