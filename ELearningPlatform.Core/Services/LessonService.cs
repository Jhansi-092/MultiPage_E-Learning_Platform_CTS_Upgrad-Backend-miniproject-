using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using AutoMapper;
using ELearningPlatform.Core.DTOs.Lesson;
using ELearningPlatform.Core.Entities;
using ELearningPlatform.Core.Interfaces.Repositories;
using ELearningPlatform.Core.Interfaces.Services;

namespace ELearningPlatform.Core.Services
{
    public class LessonService : ILessonService
    {
        private readonly IGenericRepository<Lesson> _repository;
        private readonly IMapper _mapper;

        public LessonService(IGenericRepository<Lesson> repository, IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<IEnumerable<LessonResponseDto>> GetLessonsByCourseAsync(int courseId)
        {
            var lessons = await _repository.GetAllAsync();
            var filtered = lessons.Where(l => l.CourseId == courseId);
            return _mapper.Map<IEnumerable<LessonResponseDto>>(filtered);
        }

        public async Task<LessonResponseDto> GetLessonByIdAsync(int id)
        {
            var lesson = await _repository.GetByIdAsync(id);
            return _mapper.Map<LessonResponseDto>(lesson);
        }

        public async Task<LessonResponseDto> CreateLessonAsync(LessonCreateDto dto)
        {
            var lesson = new Lesson
            {
                CourseId = dto.CourseId,
                Title = dto.Title,
                Content = dto.Content,
                OrderIndex = dto.OrderIndex
            };
            
            var created = await _repository.CreateAsync(lesson);
            return _mapper.Map<LessonResponseDto>(created);
        }

        public async Task<bool> UpdateLessonAsync(int id, LessonUpdateDto dto)
        {
            var lesson = await _repository.GetByIdAsync(id);
            if (lesson == null) return false;

            lesson.Title = dto.Title;
            lesson.Content = dto.Content;
            lesson.OrderIndex = dto.OrderIndex;

            await _repository.UpdateAsync(lesson);
            return true;
        }

        public async Task<bool> DeleteLessonAsync(int id)
        {
            var lesson = await _repository.GetByIdAsync(id);
            if (lesson == null) return false;

            await _repository.DeleteAsync(id);
            return true;
        }
    }
}
