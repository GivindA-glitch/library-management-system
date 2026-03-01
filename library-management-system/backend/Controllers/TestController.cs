using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Models;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/test")]
    public class TestController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TestController(AppDbContext context)
        {
            _context = context;
        }

        // Test DB connection
        [HttpGet("connection")]
        public async Task<IActionResult> TestConnection()
        {
            var canConnect = await _context.Database.CanConnectAsync();

            return Ok(new
            {
                database = "SQLite",
                connected = canConnect
            });
        }

        // Test read
        [HttpGet("count")]
        public async Task<IActionResult> CountBooks()
        {
            var count = await _context.Books.CountAsync();

            return Ok(new
            {
                booksCount = count
            });
        }

        // Test write
        [HttpPost("insert")]
        public async Task<IActionResult> InsertTestBook()
        {
            var book = new Book
            {
                Title = "Test Book",
                Author = "SQLite Test"
            };

            _context.Books.Add(book);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Insert successful",
                bookId = book.Id
            });
        }
    }
}