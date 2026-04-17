using Microsoft.AspNetCore.Mvc;

namespace ELearningPlatform.Web.Pages.Lessons
{
    public class ViewModel : AuthenticatedPageModel
    {
        [BindProperty(SupportsGet = true)]
        public int CourseId { get; set; }

        [BindProperty(SupportsGet = true)]
        public int LessonId { get; set; }

        public void OnGet()
        {
            // Initialization happens in JS (lesson.js fetches course details and active lesson state)
        }
    }
}
