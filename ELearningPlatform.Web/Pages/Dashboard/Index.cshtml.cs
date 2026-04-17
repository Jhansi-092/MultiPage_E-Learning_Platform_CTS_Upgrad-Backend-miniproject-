using Microsoft.AspNetCore.Mvc.RazorPages;
using ELearningPlatform.Web.Services;
using ELearningPlatform.Core.DTOs;
using ELearningPlatform.Core.DTOs.Course;
using ELearningPlatform.Core.DTOs.Result;

namespace ELearningPlatform.Web.Pages.Dashboard
{
    public class IndexModel : AuthenticatedPageModel
    {
        private readonly ApiService _api;

        public List<CourseResponseDto> Courses { get; set; } = new();
        public List<ResultResponseDto> RecentResults { get; set; } = new();
        public int TotalCourses { get; set; }
        public int AvgScore { get; set; }
        public int ResultsCount { get; set; }

        public IndexModel(ApiService api) { _api = api; }

        public async Task OnGetAsync()
        {
            var coursesTask = _api.GetCoursesAsync();
            var resultsTask = _api.GetUserResultsAsync(CurrentUserId);
            await Task.WhenAll(coursesTask, resultsTask);

            Courses       = coursesTask.Result ?? new();
            var allResults = resultsTask.Result ?? new();

            TotalCourses  = Courses.Count;
            ResultsCount  = allResults.Count;
            AvgScore      = allResults.Count > 0
                            ? (int)Math.Round(allResults.Average(r => r.Score))
                            : 0;

            RecentResults = allResults
                            .OrderByDescending(r => r.AttemptDate)
                            .Take(5)
                            .ToList();
        }
    }
}
