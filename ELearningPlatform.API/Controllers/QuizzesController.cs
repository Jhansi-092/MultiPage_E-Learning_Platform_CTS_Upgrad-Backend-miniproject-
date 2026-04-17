using System;
using System.Threading.Tasks;
using ELearningPlatform.Core.DTOs.Question;
using ELearningPlatform.Core.DTOs.Quiz;
using ELearningPlatform.Core.Interfaces.Services;
using Microsoft.AspNetCore.Mvc;

namespace ELearningPlatform.API.Controllers
{
    [ApiController]
    public class QuizzesController : ControllerBase
    {
        private readonly IQuizService _quizService;

        public QuizzesController(IQuizService quizService)
        {
            _quizService = quizService;
        }

        [HttpGet("api/quizzes/{courseId}")]
        public async Task<IActionResult> GetByCourse(int courseId)
        {
            try
            {
                var quizzes = await _quizService.GetQuizzesByCourseAsync(courseId);
                return Ok(quizzes);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpGet("api/quizzes/detail/{quizId}")]
        public async Task<IActionResult> GetById(int quizId)
        {
            try
            {
                var quiz = await _quizService.GetQuizByIdAsync(quizId);
                if (quiz == null) return NotFound();
                return Ok(quiz);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPost("api/quizzes")]
        public async Task<IActionResult> Create(QuizCreateDto dto)
        {
            try
            {
                if (!ModelState.IsValid) return BadRequest(ModelState);
                var quiz = await _quizService.CreateQuizAsync(dto);
                return StatusCode(201, quiz);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpGet("api/quizzes/{quizId}/questions")]
        public async Task<IActionResult> GetQuestions(int quizId)
        {
            try
            {
                var questions = await _quizService.GetQuestionsForQuizAsync(quizId);
                return Ok(questions);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPost("api/questions")]
        public async Task<IActionResult> AddQuestion(QuestionCreateDto dto)
        {
            try
            {
                if (!ModelState.IsValid) return BadRequest(ModelState);
                var question = await _quizService.AddQuestionAsync(dto);
                return StatusCode(201, question);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPost("api/quizzes/{quizId}/submit")]
        public async Task<IActionResult> SubmitQuiz(int quizId, QuizSubmitDto dto)
        {
            try
            {
                if (!ModelState.IsValid) return BadRequest(ModelState);
                var result = await _quizService.SubmitQuizAsync(quizId, dto);
                return Ok(result);
            }
            catch (ArgumentException ex)
            {
                return NotFound(ex.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
    }
}
