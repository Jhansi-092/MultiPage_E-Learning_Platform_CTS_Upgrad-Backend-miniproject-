using System;
using System.Threading.Tasks;
using AutoMapper;
using ELearningPlatform.Core.DTOs.User;
using ELearningPlatform.Core.Entities;
using ELearningPlatform.Core.Interfaces.Repositories;
using ELearningPlatform.Core.Interfaces.Services;

namespace ELearningPlatform.Core.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _repository;
        private readonly IMapper _mapper;

        public UserService(IUserRepository repository, IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<UserResponseDto> RegisterUserAsync(UserRegisterDto dto)
        {
            var existingUser = await _repository.GetByEmailAsync(dto.Email);
            if (existingUser != null)
            {
                throw new InvalidOperationException("Email already exists");
            }

            // Changed WorkFactor to 8 (from default 11/12) to significantly speed up login/register performance
            var hash = BCrypt.Net.BCrypt.HashPassword(dto.Password, 8);

            var user = new User
            {
                FullName = dto.FullName,
                Email = dto.Email,
                PasswordHash = hash,
                CreatedAt = DateTime.Now
            };

            var created = await _repository.CreateAsync(user);
            return _mapper.Map<UserResponseDto>(created);
        }

        public async Task<UserResponseDto?> GetUserByIdAsync(int id)
        {
            var user = await _repository.GetByIdAsync(id);
            if (user == null) return null;
            return _mapper.Map<UserResponseDto>(user);
        }

        public async Task<bool> UpdateUserAsync(int id, UserUpdateDto dto)
        {
            var user = await _repository.GetByIdAsync(id);
            if (user == null) return false;

            user.FullName = dto.FullName;
            user.Email = dto.Email;
            
            await _repository.UpdateAsync(user);
            return true;
        }

        public async Task<UserResponseDto?> LoginAsync(UserLoginDto dto)
        {
            var user = await _repository.GetByEmailAsync(dto.Email);
            if (user == null) return null;

            bool isValid = BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash);
            if (!isValid) return null;

            return _mapper.Map<UserResponseDto>(user);
        }
    }
}
