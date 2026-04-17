using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using ELearningPlatform.Core.DTOs.Result;
using ELearningPlatform.Core.Interfaces.Repositories;
using ELearningPlatform.Core.Interfaces.Services;

namespace ELearningPlatform.Core.Services
{
    public class ResultService : IResultService
    {
        private readonly IResultRepository _repository;
        private readonly IMapper _mapper;

        public ResultService(IResultRepository repository, IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<IEnumerable<ResultResponseDto>> GetResultsByUserAsync(int userId)
        {
            var results = await _repository.GetResultsByUserAsync(userId);
            return _mapper.Map<IEnumerable<ResultResponseDto>>(results);
        }

        public async Task<ResultResponseDto> GetResultByIdAsync(int id)
        {
            var result = await _repository.GetByIdWithQuizAsync(id);
            return _mapper.Map<ResultResponseDto>(result);
        }
    }
}
