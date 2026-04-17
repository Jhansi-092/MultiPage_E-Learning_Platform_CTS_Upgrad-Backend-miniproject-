using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using AutoMapper;
using ELearningPlatform.Core.DTOs.Lesson;
using ELearningPlatform.Core.Entities;
using ELearningPlatform.Core.Interfaces.Repositories;
using ELearningPlatform.Core.Services;
using Moq;
using Xunit;

namespace ELearningPlatform.Tests
{
    public class LessonServiceTests
    {
        private readonly Mock<IGenericRepository<Lesson>> _repoMock;
        private readonly Mock<IMapper> _mapperMock;
        private readonly LessonService _lessonService;

        public LessonServiceTests()
        {
            _repoMock = new Mock<IGenericRepository<Lesson>>();
            _mapperMock = new Mock<IMapper>();
            _lessonService = new LessonService(_repoMock.Object, _mapperMock.Object);
        }

        [Fact]
        public async Task GetLessonsByCourseAsync_ReturnsFilteredLessons()
        {
            var lessons = new List<Lesson>
            {
                new Lesson { LessonId = 1, CourseId = 1 },
                new Lesson { LessonId = 2, CourseId = 2 },
                new Lesson { LessonId = 3, CourseId = 1 }
            };

            var dtos = new List<LessonResponseDto>
            {
                new LessonResponseDto { LessonId = 1, CourseId = 1 },
                new LessonResponseDto { LessonId = 3, CourseId = 1 }
            };

            _repoMock.Setup(r => r.GetAllAsync()).ReturnsAsync(lessons);
            _mapperMock.Setup(m => m.Map<IEnumerable<LessonResponseDto>>(It.IsAny<IEnumerable<Lesson>>())).Returns(dtos);

            var result = await _lessonService.GetLessonsByCourseAsync(1);

            Assert.NotNull(result);
            Assert.Equal(2, result.Count());
            Assert.All(result, r => Assert.Equal(1, r.CourseId));
        }
    }
}
