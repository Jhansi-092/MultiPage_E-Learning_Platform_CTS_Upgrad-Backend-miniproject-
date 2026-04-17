using System.Collections.Generic;
using System.Threading.Tasks;
using ELearningPlatform.Core.Entities;
using ELearningPlatform.Core.Interfaces.Repositories;
using ELearningPlatform.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace ELearningPlatform.Infrastructure.Repositories
{
    public class CourseRepository : GenericRepository<Course>, ICourseRepository
    {
        public CourseRepository(AppDbContext context) : base(context)
        {
        }

        public async Task<IEnumerable<Course>> GetCoursesWithCreatorAsync()
        {
            return await _dbSet.Include(c => c.Creator).AsNoTracking().ToListAsync();
        }

        public async Task<Course?> GetCourseWithLessonsAndQuizzesAsync(int courseId)
        {
            return await _dbSet
                .Include(c => c.Lessons)
                .Include(c => c.Quizzes)
                .AsNoTracking()
                .FirstOrDefaultAsync(c => c.CourseId == courseId);
        }
    }
}
