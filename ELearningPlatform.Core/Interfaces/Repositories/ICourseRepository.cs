using System.Collections.Generic;
using System.Threading.Tasks;
using ELearningPlatform.Core.Entities;

namespace ELearningPlatform.Core.Interfaces.Repositories
{
    public interface ICourseRepository : IGenericRepository<Course>
    {
        Task<IEnumerable<Course>> GetCoursesWithCreatorAsync();
        Task<Course?> GetCourseWithLessonsAndQuizzesAsync(int courseId);
    }
}
