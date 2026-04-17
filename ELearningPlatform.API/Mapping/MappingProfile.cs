using AutoMapper;
using ELearningPlatform.Core.Entities;
using ELearningPlatform.Core.DTOs.User;
using ELearningPlatform.Core.DTOs.Course;
using ELearningPlatform.Core.DTOs.Lesson;
using ELearningPlatform.Core.DTOs.Quiz;
using ELearningPlatform.Core.DTOs.Question;
using ELearningPlatform.Core.DTOs.Result;

namespace ELearningPlatform.API.Mapping
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<User, UserResponseDto>();
            
            CreateMap<Course, CourseResponseDto>()
                .ForMember(dest => dest.CreatorName, opt => opt.MapFrom(src => src.Creator != null ? src.Creator.FullName : string.Empty));
                
            CreateMap<Lesson, LessonResponseDto>();
            
            CreateMap<Quiz, QuizResponseDto>()
                .ForMember(dest => dest.QuestionCount, opt => opt.MapFrom(src => src.Questions != null ? src.Questions.Count : 0));
                
            CreateMap<Question, QuestionResponseDto>();
            
            CreateMap<Result, ResultResponseDto>()
                .ForMember(dest => dest.QuizTitle, opt => opt.MapFrom(src => src.Quiz != null ? src.Quiz.Title : string.Empty))
                .ForMember(dest => dest.CourseTitle, opt => opt.MapFrom(src => src.Quiz != null && src.Quiz.Course != null ? src.Quiz.Course.Title : string.Empty))
                .ForMember(dest => dest.CourseId, opt => opt.MapFrom(src => src.Quiz != null ? src.Quiz.CourseId : 0));
        }
    }
}
