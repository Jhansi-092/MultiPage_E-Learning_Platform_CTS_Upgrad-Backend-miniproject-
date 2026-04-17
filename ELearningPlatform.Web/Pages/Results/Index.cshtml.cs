using Microsoft.AspNetCore.Mvc.RazorPages;

namespace ELearningPlatform.Web.Pages.Results
{
    public class IndexModel : AuthenticatedPageModel
    {
        public void OnGet()
        {
            // Empty. Data is loaded dynamically via results.js calling api.getUserQuizResults().
        }
    }
}
