namespace BookmarkVault.Core.DTOs;

public class CreateBookmarkDto
{
    public string Url { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? Tags { get; set; }
    public bool? IsFavorite { get; set; }
}

public class UpdateBookmarkDto
{
    public string? Url { get; set; }
    public string? Title { get; set; }
    public string? Description { get; set; }
    public string? Tags { get; set; }
    public bool? IsFavorite { get; set; }
}