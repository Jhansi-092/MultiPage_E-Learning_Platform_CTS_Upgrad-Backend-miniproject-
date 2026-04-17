using Microsoft.AspNetCore.Mvc.RazorPages;
using ELearningPlatform.Web.Services;
using ELearningPlatform.Core.DTOs.Course;
using ELearningPlatform.Core.DTOs.Quiz;

namespace ELearningPlatform.Web.Pages.Quizzes
{
    public class IndexModel : AuthenticatedPageModel
    {
        private readonly ApiService _api;

        public List<ExtendedQuizDto> AllQuizzes { get; set; } = new();

        public IndexModel(ApiService api) { _api = api; }

        public async Task OnGetAsync()
        {
            var courses = await _api.GetCoursesAsync() ?? new();

            foreach (var course in courses)
            {
                var quizzes = await _api.GetQuizzesByCourseAsync(course.CourseId) ?? new();
                foreach (var quiz in quizzes)
                {
                    AllQuizzes.Add(new ExtendedQuizDto
                    {
                        Quiz = quiz,
                        CourseId = course.CourseId,
                        CourseTitle = course.Title
                    });
                }
            }
        }

        public class ExtendedQuizDto
        {
            public QuizResponseDto Quiz { get; set; } = null!;
            public int CourseId { get; set; }
            public string CourseTitle { get; set; } = "";
        }
    }
}
