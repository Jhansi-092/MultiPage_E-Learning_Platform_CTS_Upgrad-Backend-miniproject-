using Microsoft.AspNetCore.Mvc.RazorPages;

namespace ELearningPlatform.Web.Pages.Courses
{
    public class IndexModel : AuthenticatedPageModel
    {
        public void OnGet()
        {
            // The courses list requires no server-side fetching 
            // since the JS frontend file `courses.js` does the fetching, 
            // pagination, and filtering dynamically!
            // We just render the shell.
        }
    }
}
