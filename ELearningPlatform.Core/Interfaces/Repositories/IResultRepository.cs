using System.Collections.Generic;
using System.Threading.Tasks;
using ELearningPlatform.Core.Entities;

namespace ELearningPlatform.Core.Interfaces.Repositories
{
    public interface IResultRepository : IGenericRepository<Result>
    {
        Task<IEnumerable<Result>> GetResultsByUserAsync(int userId);
        Task<Result> GetByIdWithQuizAsync(int resultId);
    }
}
