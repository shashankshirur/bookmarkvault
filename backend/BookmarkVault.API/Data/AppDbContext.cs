using Microsoft.EntityFrameworkCore;
using BookmarkVault.Core.Models;

namespace BookmarkVault.API.Data;

public class AppDbContext : DbContext
{
    public  AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Bookmark> BookMarks => Set<Bookmark>();
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Bookmark>(entity =>
        {
            entity.HasKey(b => b.Id);
            entity.Property(b => b.Url).IsRequired().HasMaxLength(2048);
            entity.Property(b => b.Title).IsRequired().HasMaxLength(500);
            entity.Property(b => b.Description).HasMaxLength(1000);
            entity.Property(b => b.Tags).HasMaxLength(500);
        });
    }
}