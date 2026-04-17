using Microsoft.AspNetCore.Mvc;
using ELearningPlatform.Web.Services;

namespace ELearningPlatform.Web.Pages.Courses
{
    public class DetailModel : AuthenticatedPageModel
    {
        [BindProperty(SupportsGet = true)]
        public int Id { get; set; }

        public void OnGet()
        {
            // Rely on `course-detail.js` to fetch and render the course details based on URL param.
        }
    }
}
