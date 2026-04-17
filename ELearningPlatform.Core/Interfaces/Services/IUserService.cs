using System.Threading.Tasks;
using ELearningPlatform.Core.DTOs.User;

namespace ELearningPlatform.Core.Interfaces.Services
{
    public interface IUserService
    {
        Task<UserResponseDto> RegisterUserAsync(UserRegisterDto dto);
        Task<UserResponseDto?> GetUserByIdAsync(int id);
        Task<bool> UpdateUserAsync(int id, UserUpdateDto dto);
        Task<UserResponseDto?> LoginAsync(UserLoginDto dto);
    }
}
