using System.Collections.Generic;
using System.Threading.Tasks;
using ELearningPlatform.Core.DTOs.Course;

namespace ELearningPlatform.Core.Interfaces.Services
{
    public interface ICourseService
    {
        Task<IEnumerable<CourseResponseDto>> GetAllCoursesAsync();
        Task<CourseResponseDto?> GetCourseByIdAsync(int id);
        Task<CourseResponseDto> CreateCourseAsync(CourseCreateDto dto);
        Task<bool> UpdateCourseAsync(int id, CourseUpdateDto dto);
        Task<bool> DeleteCourseAsync(int id);
    }
}
