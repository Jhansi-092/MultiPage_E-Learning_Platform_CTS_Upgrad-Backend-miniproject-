using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Microsoft.AspNetCore.Mvc.Filters;

namespace ELearningPlatform.Web.Pages
{
    public abstract class AuthenticatedPageModel : PageModel
    {
        public int CurrentUserId =>
            int.Parse(HttpContext.Session.GetString("UserId") ?? "0");

        public string CurrentUserName =>
            HttpContext.Session.GetString("UserName") ?? "";

        public string CurrentUserEmail =>
            HttpContext.Session.GetString("UserEmail") ?? "";

        public override void OnPageHandlerExecuting(PageHandlerExecutingContext context)
        {
            if (HttpContext.Session.GetString("UserId") == null)
            {
                context.Result = new RedirectToPageResult("/Auth/Login");
            }
            base.OnPageHandlerExecuting(context);
        }
    }
}
