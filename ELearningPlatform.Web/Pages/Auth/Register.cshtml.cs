using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using ELearningPlatform.Core.DTOs;
using ELearningPlatform.Core.DTOs.User;
using ELearningPlatform.Web.Services;

namespace ELearningPlatform.Web.Pages.Auth
{
    public class RegisterModel : PageModel
    {
        private readonly ApiService _api;

        [BindProperty]
        public RegisterInputModel Input { get; set; } = new();
        public string? ErrorMessage { get; set; }
        public string? SuccessUserId { get; set; }

        public RegisterModel(ApiService api) { _api = api; }

        public IActionResult OnGet()
        {
            if (HttpContext.Session.GetString("UserId") != null)
                return RedirectToPage("/Dashboard/Index");
            return Page();
        }

        public async Task<IActionResult> OnPostAsync()
        {
            if (!ModelState.IsValid) return Page();

            if (Input.Password != Input.ConfirmPassword)
            {
                ModelState.AddModelError("Input.ConfirmPassword", "Passwords do not match.");
                return Page();
            }

            var dto = new UserRegisterDto {
                FullName = Input.FullName,
                Email    = Input.Email,
                Password = Input.Password
            };

            var (user, status) = await _api.PostAsync<UserResponseDto>("api/users/register", dto);

            if (status == 201 && user != null)
            {
                SuccessUserId = user.UserId.ToString();
                HttpContext.Session.SetString("UserId",    user.UserId.ToString());
                HttpContext.Session.SetString("UserName",  user.FullName);
                HttpContext.Session.SetString("UserEmail", user.Email);
                return RedirectToPage("/Dashboard/Index");
            }

            if (status == 400)
                ErrorMessage = "This email is already registered. Please sign in.";
            else
                ErrorMessage = "Registration failed. Please try again.";

            return Page();
        }
    }

    public class RegisterInputModel
    {
        [Required, MaxLength(200)]
        public string FullName { get; set; } = "";

        [Required, EmailAddress]
        public string Email { get; set; } = "";

        [Required, MinLength(8)]
        public string Password { get; set; } = "";

        [Required]
        public string ConfirmPassword { get; set; } = "";

        [Range(typeof(bool), "true", "true", ErrorMessage = "You must agree to the terms.")]
        public bool AgreeToTerms { get; set; }
    }
}
