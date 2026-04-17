using System.Net.Http.Json;
using ELearningPlatform.Core.DTOs;
using ELearningPlatform.Core.DTOs.Course;
using ELearningPlatform.Core.DTOs.Lesson;
using ELearningPlatform.Core.DTOs.Quiz;
using ELearningPlatform.Core.DTOs.Question;
using ELearningPlatform.Core.DTOs.User;
using ELearningPlatform.Core.DTOs.Result;

namespace ELearningPlatform.Web.Services
{
    public class ApiService
    {
        private readonly HttpClient _http;

        public ApiService(IHttpClientFactory factory)
        {
            _http = factory.CreateClient("ELearnAPI");
        }

        // Generic GET
        public async Task<T?> GetAsync<T>(string endpoint)
        {
            var response = await _http.GetAsync(endpoint);
            if (!response.IsSuccessStatusCode) return default;
            return await response.Content.ReadFromJsonAsync<T>();
        }

        // Generic POST — returns deserialized response
        public async Task<(T? data, int statusCode)> PostAsync<T>(string endpoint, object body)
        {
            var response = await _http.PostAsJsonAsync(endpoint, body);
            var data = response.IsSuccessStatusCode
                ? await response.Content.ReadFromJsonAsync<T>()
                : default;
            return (data, (int)response.StatusCode);
        }

        // Generic PUT
        public async Task<bool> PutAsync(string endpoint, object body)
        {
            var response = await _http.PutAsJsonAsync(endpoint, body);
            return response.IsSuccessStatusCode;
        }

        // Generic DELETE
        public async Task<bool> DeleteAsync(string endpoint)
        {
            var response = await _http.DeleteAsync(endpoint);
            return response.IsSuccessStatusCode;
        }

        // --- Specific methods ---

        // Courses
        public Task<List<CourseResponseDto>?> GetCoursesAsync()
            => GetAsync<List<CourseResponseDto>>("api/courses");

        public Task<CourseResponseDto?> GetCourseByIdAsync(int id)
            => GetAsync<CourseResponseDto>($"api/courses/{id}");

        public Task<List<LessonResponseDto>?> GetLessonsByCourseAsync(int courseId)
            => GetAsync<List<LessonResponseDto>>($"api/courses/{courseId}/lessons");

        public Task<List<QuizResponseDto>?> GetQuizzesByCourseAsync(int courseId)
            => GetAsync<List<QuizResponseDto>>($"api/quizzes/{courseId}");

        public Task<List<QuestionResponseDto>?> GetQuizQuestionsAsync(int quizId)
            => GetAsync<List<QuestionResponseDto>>($"api/quizzes/{quizId}/questions");

        public Task<UserResponseDto?> GetUserByIdAsync(int userId)
            => GetAsync<UserResponseDto>($"api/users/{userId}");

        public Task<List<ResultResponseDto>?> GetUserResultsAsync(int userId)
            => GetAsync<List<ResultResponseDto>>($"api/results/user/{userId}");

        public Task<(UserResponseDto? data, int statusCode)> LoginAsync(UserLoginDto dto)
            => PostAsync<UserResponseDto>("api/users/login", dto);
    }
}
