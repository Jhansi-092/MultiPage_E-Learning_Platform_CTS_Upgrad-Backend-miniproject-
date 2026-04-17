using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ELearningPlatform.Core.Entities;
using ELearningPlatform.Core.Interfaces.Repositories;
using ELearningPlatform.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace ELearningPlatform.Infrastructure.Repositories
{
    public class ResultRepository : GenericRepository<Result>, IResultRepository
    {
        public ResultRepository(AppDbContext context) : base(context)
        {
        }

        public async Task<IEnumerable<Result>> GetResultsByUserAsync(int userId)
        {
            return await _dbSet
                .Include(r => r.Quiz)
                    .ThenInclude(q => q.Course)
                .Where(r => r.UserId == userId)
                .AsNoTracking()
                .ToListAsync();
        }

        public async Task<Result> GetByIdWithQuizAsync(int resultId)
        {
            return await _dbSet
                .Include(r => r.Quiz)
                    .ThenInclude(q => q.Course)
                .AsNoTracking()
                .FirstOrDefaultAsync(r => r.ResultId == resultId);
        }
    }
}
