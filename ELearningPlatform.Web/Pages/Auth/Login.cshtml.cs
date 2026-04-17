using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using ELearningPlatform.Web.Services;
using ELearningPlatform.Core.DTOs.User;

namespace ELearningPlatform.Web.Pages.Auth
{
    public class LoginModel : PageModel
    {
        private readonly ApiService _api;

        [BindProperty]
        public LoginInputModel Input { get; set; } = new();
        public string? ErrorMessage { get; set; }

        public LoginModel(ApiService api) { _api = api; }

        public IActionResult OnGet()
        {
            if (HttpContext.Session.GetString("UserId") != null)
                return RedirectToPage("/Dashboard/Index");
            return Page();
        }

        public async Task<IActionResult> OnPostAsync()
        {
            if (!ModelState.IsValid) return Page();

            var dto = new UserLoginDto 
            { 
                Email    = Input.Email, 
                Password = Input.Password 
            };

            var (user, status) = await _api.LoginAsync(dto);

            if (status == 200 && user != null)
            {
                HttpContext.Session.SetString("UserId",    user.UserId.ToString());
                HttpContext.Session.SetString("UserName",  user.FullName);
                HttpContext.Session.SetString("UserEmail", user.Email);
                return RedirectToPage("/Dashboard/Index");
            }

            ErrorMessage = "Invalid email address or password.";
            return Page();
        }
    }

    public class LoginInputModel
    {
        [Required, EmailAddress]
        public string Email { get; set; } = "";

        [Required]
        [DataType(DataType.Password)]
        public string Password { get; set; } = "";
    }
}
