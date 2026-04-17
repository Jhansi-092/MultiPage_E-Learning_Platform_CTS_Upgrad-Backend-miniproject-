using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using AutoMapper;
using ELearningPlatform.Core.DTOs.Course;
using ELearningPlatform.Core.Entities;
using ELearningPlatform.Core.Interfaces.Repositories;
using ELearningPlatform.Core.Services;
using Moq;
using Xunit;

namespace ELearningPlatform.Tests
{
    public class CourseServiceTests
    {
        private readonly Mock<ICourseRepository> _repoMock;
        private readonly Mock<IMapper> _mapperMock;
        private readonly CourseService _courseService;

        public CourseServiceTests()
        {
            _repoMock = new Mock<ICourseRepository>();
            _mapperMock = new Mock<IMapper>();
            _courseService = new CourseService(_repoMock.Object, _mapperMock.Object);
        }

        [Fact]
        public async Task GetAllCoursesAsync_ReturnsMappedDtos()
        {
            var courses = new List<Course> { new Course { CourseId = 1 } };
            var dtos = new List<CourseResponseDto> { new CourseResponseDto { CourseId = 1 } };

            _repoMock.Setup(r => r.GetCoursesWithCreatorAsync()).ReturnsAsync(courses);
            _mapperMock.Setup(m => m.Map<IEnumerable<CourseResponseDto>>(courses)).Returns(dtos);

            var result = await _courseService.GetAllCoursesAsync();

            Assert.NotNull(result);
            Assert.Single(result);
            Assert.Equal(1, result.First().CourseId);
        }

        [Fact]
        public async Task CreateCourseAsync_ReturnsCorrectCourseResponseDto()
        {
            var createDto = new CourseCreateDto { Title = "Test" };
            var course = new Course { CourseId = 1, Title = "Test" };
            var responseDto = new CourseResponseDto { CourseId = 1, Title = "Test" };

            _repoMock.Setup(r => r.CreateAsync(It.IsAny<Course>())).ReturnsAsync(course);
            _mapperMock.Setup(m => m.Map<CourseResponseDto>(course)).Returns(responseDto);

            var result = await _courseService.CreateCourseAsync(createDto);

            Assert.NotNull(result);
            Assert.Equal(1, result.CourseId);
            Assert.Equal("Test", result.Title);
        }

        [Fact]
        public async Task DeleteCourseAsync_ReturnsFalse_WhenCourseNotFound()
        {
            _repoMock.Setup(r => r.GetByIdAsync(1)).ReturnsAsync((Course?)null);

            var result = await _courseService.DeleteCourseAsync(1);

            Assert.False(result);
        }

        [Fact]
        public async Task UpdateCourseAsync_ReturnsTrue_WhenCourseExists()
        {
            var updateDto = new CourseUpdateDto { Title = "New" };
            var course = new Course { CourseId = 1, Title = "Old" };

            _repoMock.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(course);
            _repoMock.Setup(r => r.UpdateAsync(It.IsAny<Course>())).Returns(Task.CompletedTask);

            var result = await _courseService.UpdateCourseAsync(1, updateDto);

            Assert.True(result);
        }
    }
}
