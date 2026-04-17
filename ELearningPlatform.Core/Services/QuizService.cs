using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using AutoMapper;
using ELearningPlatform.Core.DTOs.Question;
using ELearningPlatform.Core.DTOs.Quiz;
using ELearningPlatform.Core.DTOs.Result;
using ELearningPlatform.Core.Entities;
using ELearningPlatform.Core.Interfaces.Repositories;
using ELearningPlatform.Core.Interfaces.Services;

namespace ELearningPlatform.Core.Services
{
    public class QuizService : IQuizService
    {
        private readonly IQuizRepository _quizRepository;
        private readonly IGenericRepository<Question> _questionRepository;
        private readonly IResultRepository _resultRepository;
        private readonly IMapper _mapper;

        public QuizService(IQuizRepository quizRepository, 
            IGenericRepository<Question> questionRepository, 
            IResultRepository resultRepository,
            IMapper mapper)
        {
            _quizRepository = quizRepository;
            _questionRepository = questionRepository;
            _resultRepository = resultRepository;
            _mapper = mapper;
        }

        public async Task<IEnumerable<QuizResponseDto>> GetQuizzesByCourseAsync(int courseId)
        {
            var quizzes = await _quizRepository.GetQuizzesByCourseAsync(courseId);
            return _mapper.Map<IEnumerable<QuizResponseDto>>(quizzes);
        }
        
        public async Task<QuizResponseDto> GetQuizByIdAsync(int id)
        {
            var quiz = await _quizRepository.GetByIdAsync(id);
            return _mapper.Map<QuizResponseDto>(quiz);
        }

        public async Task<IEnumerable<QuestionResponseDto>> GetQuestionsForQuizAsync(int quizId)
        {
            var quiz = await _quizRepository.GetQuizWithQuestionsAsync(quizId);
            if (quiz == null) return new List<QuestionResponseDto>();
            return _mapper.Map<IEnumerable<QuestionResponseDto>>(quiz.Questions);
        }

        public async Task<QuizResponseDto> CreateQuizAsync(QuizCreateDto dto)
        {
            var quiz = new Quiz
            {
                CourseId = dto.CourseId,
                Title = dto.Title
            };
            
            var created = await _quizRepository.CreateAsync(quiz);
            return _mapper.Map<QuizResponseDto>(created);
        }

        public async Task<QuestionResponseDto> AddQuestionAsync(QuestionCreateDto dto)
        {
            var question = new Question
            {
                QuizId = dto.QuizId,
                QuestionText = dto.QuestionText,
                OptionA = dto.OptionA,
                OptionB = dto.OptionB,
                OptionC = dto.OptionC,
                OptionD = dto.OptionD,
                CorrectAnswer = dto.CorrectAnswer
            };
            
            var created = await _questionRepository.CreateAsync(question);
            return _mapper.Map<QuestionResponseDto>(created);
        }

        public async Task<ResultResponseDto> SubmitQuizAsync(int quizId, QuizSubmitDto dto)
        {
            var quiz = await _quizRepository.GetQuizWithQuestionsAsync(quizId);
            if (quiz == null) throw new ArgumentException($"Quiz {quizId} not found");

            int correctCount = 0;
            int totalCount = quiz.Questions.Count;

            if (totalCount > 0)
            {
                foreach (var answerDto in dto.Answers)
                {
                    var question = quiz.Questions.FirstOrDefault(q => q.QuestionId == answerDto.QuestionId);
                    if (question != null && string.Equals(question.CorrectAnswer, answerDto.SelectedAnswer, StringComparison.OrdinalIgnoreCase))
                    {
                        correctCount++;
                    }
                }
            }

            int score = totalCount == 0 ? 0 : (int)Math.Round((double)correctCount / totalCount * 100);

            var result = new Result
            {
                UserId = dto.UserId,
                QuizId = quizId,
                Score = score,
                AttemptDate = DateTime.Now
            };

            await _resultRepository.CreateAsync(result);

            // Re-fetch or manually construct to return QuizTitle populated
            var returnDto = _mapper.Map<ResultResponseDto>(result);
            returnDto.QuizTitle = quiz.Title;
            return returnDto;
        }
    }
}
