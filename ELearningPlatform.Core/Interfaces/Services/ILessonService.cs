using System.Collections.Generic;
using System.Threading.Tasks;
using ELearningPlatform.Core.DTOs.Lesson;

namespace ELearningPlatform.Core.Interfaces.Services
{
    public interface ILessonService
    {
        Task<IEnumerable<LessonResponseDto>> GetLessonsByCourseAsync(int courseId);
        Task<LessonResponseDto> GetLessonByIdAsync(int id);
        Task<LessonResponseDto> CreateLessonAsync(LessonCreateDto dto);
        Task<bool> UpdateLessonAsync(int id, LessonUpdateDto dto);
        Task<bool> DeleteLessonAsync(int id);
    }
}
