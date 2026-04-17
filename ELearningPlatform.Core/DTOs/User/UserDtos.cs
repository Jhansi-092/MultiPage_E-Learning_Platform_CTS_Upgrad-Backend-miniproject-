using System;
using System.ComponentModel.DataAnnotations;

namespace ELearningPlatform.Core.DTOs.User
{
    public class UserRegisterDto
    {
        [Required]
        [MaxLength(200)]
        public string FullName { get; set; }
        
        [Required]
        [EmailAddress]
        [MaxLength(255)]
        public string Email { get; set; }
        
        [Required]
        [MinLength(6)]
        public string Password { get; set; }
    }

    public class UserUpdateDto
    {
        [Required]
        [MaxLength(200)]
        public string FullName { get; set; }
        
        [Required]
        [EmailAddress]
        [MaxLength(255)]
        public string Email { get; set; }
    }

    public class UserResponseDto
    {
        public int UserId { get; set; }
        public string FullName { get; set; }
        public string Email { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class UserLoginDto
    {
        [Required]
        [EmailAddress]
        public string Email { get; set; }

        [Required]
        public string Password { get; set; }
    }
}
