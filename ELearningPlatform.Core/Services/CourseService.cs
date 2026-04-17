using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using ELearningPlatform.Core.DTOs.Course;
using ELearningPlatform.Core.Entities;
using ELearningPlatform.Core.Interfaces.Repositories;
using ELearningPlatform.Core.Interfaces.Services;

namespace ELearningPlatform.Core.Services
{
    public class CourseService : ICourseService
    {
        private readonly ICourseRepository _repository;
        private readonly IMapper _mapper;

        public CourseService(ICourseRepository repository, IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<IEnumerable<CourseResponseDto>> GetAllCoursesAsync()
        {
            var courses = await _repository.GetCoursesWithCreatorAsync();
            return _mapper.Map<IEnumerable<CourseResponseDto>>(courses);
        }

        public async Task<CourseResponseDto?> GetCourseByIdAsync(int id)
        {
            var course = await _repository.GetCourseWithLessonsAndQuizzesAsync(id);
            if (course == null) return null;
            return _mapper.Map<CourseResponseDto>(course);
        }

        public async Task<CourseResponseDto> CreateCourseAsync(CourseCreateDto dto)
        {
            var course = new Course
            {
                Title = dto.Title,
                Description = dto.Description,
                CreatedBy = dto.CreatedBy
            };
            
            var created = await _repository.CreateAsync(course);
            return _mapper.Map<CourseResponseDto>(created);
        }

        public async Task<bool> UpdateCourseAsync(int id, CourseUpdateDto dto)
        {
            var course = await _repository.GetByIdAsync(id);
            if (course == null) return false;

            course.Title = dto.Title;
            course.Description = dto.Description;

            await _repository.UpdateAsync(course);
            return true;
        }

        public async Task<bool> DeleteCourseAsync(int id)
        {
            var course = await _repository.GetByIdAsync(id);
            if (course == null) return false;

            await _repository.DeleteAsync(id);
            return true;
        }
    }
}
