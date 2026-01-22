using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using TuckShop.Application.Security;
using TuckShop.Domain.Entities;
using TuckShop.Infrastructure.Data;

namespace TuckShop.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly TuckShopDbContext _context;
        private readonly IConfiguration _config;

        public AuthController(TuckShopDbContext context, IConfiguration config)
        {
            _context = context;
            _config = config;
        }

        [HttpPost("register")]
        public IActionResult Register(string name, string email, string password)
        {
            if (_context.Users.Any(u => u.Email == email))
                return BadRequest("User already exists");

            var user = new User
            {
                Name = name,
                Email = email,
                PasswordHash = PasswordHasher.Hash(password),
                RoleId = 3 // Customer
            };

            _context.Users.Add(user);
            _context.SaveChanges();

            return Ok("User registered");
        }

        [HttpPost("login")]
        public IActionResult Login(string email, string password)
        {
            var hashed = PasswordHasher.Hash(password);
            var user = _context.Users
                .Where(u => u.Email == email && u.PasswordHash == hashed)
                .Select(u => new { u.Id, u.Email, Role = u.Role!.Name })
                .FirstOrDefault();

            if (user == null)
                return Unauthorized();

            var token = GenerateJwt(user.Id, user.Email, user.Role);
            return Ok(new { token });
        }

        private string GenerateJwt(int id, string email, string role)
        {
            var jwt = _config.GetSection("Jwt");
            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(jwt["Key"]!)
            );

            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, id.ToString()),
                new Claim(ClaimTypes.Email, email),
                new Claim(ClaimTypes.Role, role)
            };

            var token = new JwtSecurityToken(
                issuer: jwt["Issuer"],
                audience: jwt["Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(
                    int.Parse(jwt["ExpireMinutes"]!)
                ),
                signingCredentials: new SigningCredentials(
                    key, SecurityAlgorithms.HmacSha256
                )
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
