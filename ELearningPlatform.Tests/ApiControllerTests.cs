using System.Collections.Generic;
using System.Threading.Tasks;
using ELearningPlatform.API.Controllers;
using ELearningPlatform.Core.DTOs.Course;
using ELearningPlatform.Core.Interfaces.Services;
using Microsoft.AspNetCore.Mvc;
using Moq;
using Xunit;

namespace ELearningPlatform.Tests
{
    public class ApiControllerTests
    {
        private readonly Mock<ICourseService> _courseServiceMock;
        private readonly Mock<ILessonService> _lessonServiceMock;
        private readonly CoursesController _controller;

        public ApiControllerTests()
        {
            _courseServiceMock = new Mock<ICourseService>();
            _lessonServiceMock = new Mock<ILessonService>();
            _controller = new CoursesController(_courseServiceMock.Object, _lessonServiceMock.Object);
        }

        [Fact]
        public async Task GetAll_ReturnsOkWithCorrectData()
        {
            var dtos = new List<CourseResponseDto> { new CourseResponseDto { CourseId = 1 } };
            _courseServiceMock.Setup(s => s.GetAllCoursesAsync()).ReturnsAsync(dtos);

            var result = await _controller.GetAll();

            var okResult = Assert.IsType<OkObjectResult>(result);
            var returnValue = Assert.IsAssignableFrom<IEnumerable<CourseResponseDto>>(okResult.Value);
            Assert.Single(returnValue);
        }

        [Fact]
        public async Task GetById_ReturnsNotFound_WhenNull()
        {
            _courseServiceMock.Setup(s => s.GetCourseByIdAsync(1)).ReturnsAsync((CourseResponseDto?)null);

            var result = await _controller.GetById(1);

            Assert.IsType<NotFoundResult>(result);
        }

        [Fact]
        public async Task Create_ReturnsCreatedWithLocation()
        {
            var dto = new CourseCreateDto { Title = "Test" };
            var responseDto = new CourseResponseDto { CourseId = 1, Title = "Test" };
            _courseServiceMock.Setup(s => s.CreateCourseAsync(dto)).ReturnsAsync(responseDto);

            var result = await _controller.Create(dto);

            var createdResult = Assert.IsType<CreatedAtActionResult>(result);
            Assert.Equal(nameof(_controller.GetById), createdResult.ActionName);
            Assert.Equal(1, createdResult.RouteValues?["id"]);
            Assert.Equal(responseDto, createdResult.Value);
        }

        [Fact]
        public async Task Update_ReturnsOk_OnSuccess()
        {
            var dto = new CourseUpdateDto { Title = "Updated" };
            _courseServiceMock.Setup(s => s.UpdateCourseAsync(1, dto)).ReturnsAsync(true);

            var result = await _controller.Update(1, dto);

            Assert.IsType<OkResult>(result);
        }
    }
}
