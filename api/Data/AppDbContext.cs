using Microsoft.EntityFrameworkCore;
using JobTitlesApi.Models;

namespace JobTitlesApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Grade> Grades => Set<Grade>();
    public DbSet<JobTitle> JobTitles => Set<JobTitle>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Grade>(entity =>
        {
            entity.ToTable("Grades");
            entity.HasKey(e => e.GradeId);
            entity.Property(e => e.MinSalary).HasColumnType("decimal(18,2)");
            entity.Property(e => e.MidSalary).HasColumnType("decimal(18,2)");
            entity.Property(e => e.MaxSalary).HasColumnType("decimal(18,2)");
            entity.Property(e => e.Lti).HasColumnType("decimal(18,2)");
            entity.Property(e => e.Sti).HasColumnType("decimal(18,2)");
        });

        modelBuilder.Entity<JobTitle>(entity =>
        {
            entity.ToTable("JobTitles");
            entity.HasKey(e => e.JobTitleId);
            entity.Property(e => e.JobTitleName).HasMaxLength(255);
            entity.Property(e => e.JobCode).HasMaxLength(50);
            entity.HasIndex(e => e.JobCode).IsUnique();
            entity.HasOne(e => e.Grade)
                .WithMany(g => g.JobTitles)
                .HasForeignKey(e => e.GradeId)
                .OnDelete(DeleteBehavior.Restrict);
        });
    }
}
