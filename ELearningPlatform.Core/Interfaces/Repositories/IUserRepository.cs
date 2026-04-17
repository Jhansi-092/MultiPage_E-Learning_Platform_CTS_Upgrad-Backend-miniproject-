using System.Threading.Tasks;
using ELearningPlatform.Core.Entities;

namespace ELearningPlatform.Core.Interfaces.Repositories
{
    public interface IUserRepository : IGenericRepository<User>
    {
        Task<User?> GetByEmailAsync(string email);
    }
}
