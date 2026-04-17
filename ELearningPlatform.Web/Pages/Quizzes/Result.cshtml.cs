using Microsoft.AspNetCore.Mvc;

namespace ELearningPlatform.Web.Pages.Quizzes
{
    public class ResultModel : AuthenticatedPageModel
    {
        [BindProperty(SupportsGet = true)]
        public int Id { get; set; }

        public void OnGet()
        {
            // Similar to Take, result loads asynchronously for dynamic feedback via JS.
        }
    }
}
