using System;
using System.Threading.Tasks;
using ELearningPlatform.Core.DTOs.User;
using ELearningPlatform.Core.DTOs.Quiz;
using ELearningPlatform.Core.Entities;
using ELearningPlatform.Core.Interfaces.Repositories;
using ELearningPlatform.Core.Services;
using AutoMapper;
using Moq;
using Xunit;
using System.Collections.Generic;

namespace ELearningPlatform.Tests
{
    public class ExceptionHandlingTests
    {
        [Fact]
        public async Task SubmitQuizAsync_WithNonExistentQuizId_ThrowsArgumentException()
        {
            var quizRepoMock = new Mock<IQuizRepository>();
            var questionRepoMock = new Mock<IGenericRepository<Question>>();
            var resultRepoMock = new Mock<IResultRepository>();
            var mapperMock = new Mock<IMapper>();

            quizRepoMock.Setup(r => r.GetQuizWithQuestionsAsync(99)).ReturnsAsync((Quiz?)null);

            var service = new QuizService(
                quizRepoMock.Object, 
                questionRepoMock.Object, 
                resultRepoMock.Object, 
                mapperMock.Object);

            var dto = new QuizSubmitDto { UserId = 1, Answers = new List<QuizAnswerDto>() };

            var ex = await Assert.ThrowsAsync<ArgumentException>(() => service.SubmitQuizAsync(99, dto));
            Assert.Contains("not found", ex.Message);
        }

        [Fact]
        public async Task RegisterUserAsync_WithDuplicateEmail_ThrowsInvalidOperationException()
        {
            var userRepoMock = new Mock<IUserRepository>();
            var mapperMock = new Mock<IMapper>();

            userRepoMock.Setup(r => r.GetByEmailAsync("test@example.com")).ReturnsAsync(new User { UserId = 1 });

            var service = new UserService(userRepoMock.Object, mapperMock.Object);

            var dto = new UserRegisterDto { Email = "test@example.com", Password = "123" };

            await Assert.ThrowsAsync<InvalidOperationException>(() => service.RegisterUserAsync(dto));
        }
    }
}
