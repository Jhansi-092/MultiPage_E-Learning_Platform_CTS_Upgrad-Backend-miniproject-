using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using ELearningPlatform.Core.DTOs.Quiz;
using ELearningPlatform.Core.DTOs.Result;
using ELearningPlatform.Core.Entities;
using ELearningPlatform.Core.Interfaces.Repositories;
using ELearningPlatform.Core.Services;
using Moq;
using Xunit;

namespace ELearningPlatform.Tests
{
    public class QuizServiceTests
    {
        private readonly Mock<IQuizRepository> _quizRepoMock;
        private readonly Mock<IGenericRepository<Question>> _questionRepoMock;
        private readonly Mock<IResultRepository> _resultRepoMock;
        private readonly Mock<IMapper> _mapperMock;
        private readonly QuizService _quizService;

        public QuizServiceTests()
        {
            _quizRepoMock = new Mock<IQuizRepository>();
            _questionRepoMock = new Mock<IGenericRepository<Question>>();
            _resultRepoMock = new Mock<IResultRepository>();
            _mapperMock = new Mock<IMapper>();
            
            _quizService = new QuizService(
                _quizRepoMock.Object, 
                _questionRepoMock.Object, 
                _resultRepoMock.Object, 
                _mapperMock.Object);
        }

        [Fact]
        public async Task SubmitQuizAsync_AllCorrect_Score100()
        {
            var testQuiz = GetTestQuiz(3);
            _quizRepoMock.Setup(r => r.GetQuizWithQuestionsAsync(1)).ReturnsAsync(testQuiz);
            _mapperMock.Setup(m => m.Map<ResultResponseDto>(It.IsAny<Result>())).Returns(new ResultResponseDto { Score = 100 });

            var dto = new QuizSubmitDto 
            { 
                UserId = 1, 
                Answers = new List<QuizAnswerDto>
                {
                    new QuizAnswerDto { QuestionId = 1, SelectedAnswer = "A" },
                    new QuizAnswerDto { QuestionId = 2, SelectedAnswer = "A" },
                    new QuizAnswerDto { QuestionId = 3, SelectedAnswer = "A" }
                } 
            };

            var result = await _quizService.SubmitQuizAsync(1, dto);

            _resultRepoMock.Verify(r => r.CreateAsync(It.Is<Result>(res => res.Score == 100)), Times.Once);
        }

        [Fact]
        public async Task SubmitQuizAsync_PartiallyCorrect_ScoreCalculatedCorrectly()
        {
            var testQuiz = GetTestQuiz(3);
            _quizRepoMock.Setup(r => r.GetQuizWithQuestionsAsync(1)).ReturnsAsync(testQuiz);
            _mapperMock.Setup(m => m.Map<ResultResponseDto>(It.IsAny<Result>())).Returns(new ResultResponseDto { Score = 67 });

            var dto = new QuizSubmitDto 
            { 
                UserId = 1, 
                Answers = new List<QuizAnswerDto>
                {
                    new QuizAnswerDto { QuestionId = 1, SelectedAnswer = "A" },
                    new QuizAnswerDto { QuestionId = 2, SelectedAnswer = "A" },
                    new QuizAnswerDto { QuestionId = 3, SelectedAnswer = "B" } // wrong
                } 
            };

            await _quizService.SubmitQuizAsync(1, dto);

            // 2/3 = 66.6 -> 67
            _resultRepoMock.Verify(r => r.CreateAsync(It.Is<Result>(res => res.Score == 67)), Times.Once);
        }

        [Fact]
        public async Task SubmitQuizAsync_ZeroCorrect_Score0()
        {
            var testQuiz = GetTestQuiz(3);
            _quizRepoMock.Setup(r => r.GetQuizWithQuestionsAsync(1)).ReturnsAsync(testQuiz);
            _mapperMock.Setup(m => m.Map<ResultResponseDto>(It.IsAny<Result>())).Returns(new ResultResponseDto { Score = 0 });

            var dto = new QuizSubmitDto 
            { 
                UserId = 1, 
                Answers = new List<QuizAnswerDto>
                {
                    new QuizAnswerDto { QuestionId = 1, SelectedAnswer = "B" },
                    new QuizAnswerDto { QuestionId = 2, SelectedAnswer = "B" },
                    new QuizAnswerDto { QuestionId = 3, SelectedAnswer = "B" } 
                } 
            };

            await _quizService.SubmitQuizAsync(1, dto);

            _resultRepoMock.Verify(r => r.CreateAsync(It.Is<Result>(res => res.Score == 0)), Times.Once);
        }

        [Fact]
        public async Task SubmitQuizAsync_InvalidQuizId_ThrowsArgumentException()
        {
            _quizRepoMock.Setup(r => r.GetQuizWithQuestionsAsync(99)).ReturnsAsync((Quiz?)null);

            var dto = new QuizSubmitDto { UserId = 1, Answers = new List<QuizAnswerDto>() };

            await Assert.ThrowsAsync<ArgumentException>(() => _quizService.SubmitQuizAsync(99, dto));
        }

        private Quiz GetTestQuiz(int questionCount)
        {
            var questions = new List<Question>();
            for (int i = 1; i <= questionCount; i++)
            {
                questions.Add(new Question { QuestionId = i, CorrectAnswer = "A" });
            }
            return new Quiz { QuizId = 1, Title = "Title", Questions = questions };
        }
    }
}
