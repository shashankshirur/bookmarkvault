namespace BookmarkVault.Core.Models;

public class Bookmark
{
    public int Id { get; set; }
    
    public string Url { get; set; } = string.Empty;
    
    public string Title { get; set; } = string.Empty;
    
    public string?  Description { get; set; }
    
    public string? Tags { get; set; }
    
    public bool IsFavorite { get; set; }
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    public DateTime UpdatedAt { get; set; }
}