using BookmarkVault.API.Data;
using BookmarkVault.Core.DTOs;
using BookmarkVault.Core.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BookmarkVault.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BookmarksController : ControllerBase
{
    private readonly AppDbContext _dbContext;
    
    public BookmarksController(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Bookmark>>> GetAll()
    {
        var bookmarks = await _dbContext.BookMarks
            .OrderByDescending(b => b.CreatedAt)
            .ToListAsync();
        
        return Ok(bookmarks);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Bookmark>> GetById(int id)
    {
        var bookmark = await _dbContext.BookMarks.FindAsync(id);
        if (bookmark is null) return NotFound();
        
        return Ok(bookmark);
    }

    [HttpPost]
    public async Task<ActionResult<Bookmark>> Create(CreateBookmarkDto dto)
    {
        var bookmark = new Bookmark
        {
            Url = dto.Url,
            Title = dto.Title,
            Description = dto.Description,
            Tags = dto.Tags,
            IsFavorite = dto.IsFavorite.Value,
            CreatedAt = DateTime.UtcNow
        };
        
        _dbContext.BookMarks.Add(bookmark);
        await _dbContext.SaveChangesAsync();
        
        return CreatedAtAction("GetById", new { id = bookmark.Id }, bookmark);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<Bookmark>> Update(int id, UpdateBookmarkDto dto)
    {
        var bookmarkToUpdate = await _dbContext.BookMarks.FindAsync(id);
        if (bookmarkToUpdate is null) return NotFound();
        
        if (dto.Url is not null) bookmarkToUpdate.Url = dto.Url;
        if (dto.Title is not null) bookmarkToUpdate.Title = dto.Title;
        if (dto.Description is not null) bookmarkToUpdate.Description = dto.Description;
        if (dto.Tags is not null) bookmarkToUpdate.Tags = dto.Tags;
        if (dto.IsFavorite.HasValue) bookmarkToUpdate.IsFavorite = dto.IsFavorite.Value;
        
        await _dbContext.SaveChangesAsync();
        
        return Ok(bookmarkToUpdate);
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        var bookmark = await _dbContext.BookMarks.FindAsync(id);
        if (bookmark is null) return NotFound();
        
        _dbContext.Remove(bookmark);
        await _dbContext.SaveChangesAsync();
        
        return NoContent();
    }
}