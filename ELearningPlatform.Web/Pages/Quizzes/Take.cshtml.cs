using Microsoft.AspNetCore.Mvc;

namespace ELearningPlatform.Web.Pages.Quizzes
{
    public class TakeModel : AuthenticatedPageModel
    {
        [BindProperty(SupportsGet = true)]
        public int Id { get; set; }

        public void OnGet()
        {
            // JS initialization handles fetching quiz data based on the ID parameter.
        }
    }
}
