using System.Collections.Generic;
using System.Threading.Tasks;
using ELearningPlatform.Core.DTOs.Result;

namespace ELearningPlatform.Core.Interfaces.Services
{
    public interface IResultService
    {
        Task<IEnumerable<ResultResponseDto>> GetResultsByUserAsync(int userId);
        Task<ResultResponseDto> GetResultByIdAsync(int id);
    }
}
