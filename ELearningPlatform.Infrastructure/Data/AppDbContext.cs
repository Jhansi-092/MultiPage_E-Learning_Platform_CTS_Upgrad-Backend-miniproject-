using ELearningPlatform.Core.Entities;
using Microsoft.EntityFrameworkCore;

namespace ELearningPlatform.Infrastructure.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Course> Courses { get; set; }
        public DbSet<Lesson> Lessons { get; set; }
        public DbSet<Quiz> Quizzes { get; set; }
        public DbSet<Question> Questions { get; set; }
        public DbSet<Result> Results { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // User
            modelBuilder.Entity<User>(entity =>
            {
                entity.HasIndex(u => u.Email).IsUnique();
                entity.Property(u => u.FullName).HasMaxLength(200);
                entity.Property(u => u.PasswordHash).HasMaxLength(500);
                entity.Property(u => u.CreatedAt).HasDefaultValueSql("GETDATE()");
            });

            // Course
            modelBuilder.Entity<Course>(entity =>
            {
                entity.Property(c => c.Title).HasMaxLength(300);
                entity.HasOne(c => c.Creator)
                      .WithMany(u => u.Courses)
                      .HasForeignKey(c => c.CreatedBy)
                      .OnDelete(DeleteBehavior.NoAction);
            });

            // Lesson
            modelBuilder.Entity<Lesson>(entity =>
            {
                entity.HasOne(l => l.Course)
                      .WithMany(c => c.Lessons)
                      .HasForeignKey(l => l.CourseId)
                      .OnDelete(DeleteBehavior.Cascade);
            });

            // Quiz
            modelBuilder.Entity<Quiz>(entity =>
            {
                entity.HasOne(q => q.Course)
                      .WithMany(c => c.Quizzes)
                      .HasForeignKey(q => q.CourseId)
                      .OnDelete(DeleteBehavior.Cascade);
            });

            // Question
            modelBuilder.Entity<Question>(entity =>
            {
                entity.HasOne(q => q.Quiz)
                      .WithMany(qz => qz.Questions)
                      .HasForeignKey(q => q.QuizId)
                      .OnDelete(DeleteBehavior.Cascade);
            });

            // Result
            modelBuilder.Entity<Result>(entity =>
            {
                entity.HasOne(r => r.User)
                      .WithMany(u => u.Results)
                      .HasForeignKey(r => r.UserId)
                      .OnDelete(DeleteBehavior.NoAction);
                      
                entity.HasOne(r => r.Quiz)
                      .WithMany(q => q.Results)
                      .HasForeignKey(r => r.QuizId)
                      .OnDelete(DeleteBehavior.NoAction);
            });
        }
    }
}
