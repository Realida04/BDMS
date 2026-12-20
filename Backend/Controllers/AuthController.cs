using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Identity;
using Backend.Models;
using Backend.DTOs.UserDTO;
using Backend.Data;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.IdentityModel.Tokens;
using System.Text;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;
        private readonly IConfiguration _configuration;
        private readonly PasswordHasher<User> _hasher;

        public AuthController(
            ApplicationDbContext context,
            IMapper mapper,
            IConfiguration configuration)
        {
            _context = context;
            _mapper = mapper;
            _configuration = configuration;
            _hasher = new PasswordHasher<User>();
        }

        // REGISTER
        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDTO registerDTO)
        {
            var existingUser = await _context.Users
                .AnyAsync(u => u.Email == registerDTO.Email);

            if (existingUser)
                return BadRequest("Email already exists");

            var allowedRoles = new[] { "Admin", "User" };
            if (string.IsNullOrEmpty(registerDTO.Role) || !allowedRoles.Contains(registerDTO.Role))
                return BadRequest("Invalid role");

            var user = _mapper.Map<User>(registerDTO);
            user.Role = registerDTO.Role;
            user.PasswordHash = _hasher.HashPassword(user, registerDTO.Password);

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            var response = _mapper.Map<ReadUserDTO>(user);

            return Ok(new
            {
                message = "Registration successful",
                user = response
            });
        }

        // LOGIN
        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDTO loginDTO)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Email == loginDTO.Email);

            if (user == null)
                return Unauthorized("Invalid email or password");

            var result = _hasher.VerifyHashedPassword(
                user,
                user.PasswordHash,
                loginDTO.Password
            );

            if (result == PasswordVerificationResult.Failed)
                return Unauthorized("Invalid email or password");

            if (result == PasswordVerificationResult.SuccessRehashNeeded)
            {
                user.PasswordHash = _hasher.HashPassword(user, loginDTO.Password);
                await _context.SaveChangesAsync();
            }

            // For patient accounts (role "User"), find the matching Patient record
            // so the token can carry its id.
            int? patientId = null;
            if (user.Role == "User")
            {
                patientId = await _context.Patients
                    .Where(p => p.Email == user.Email)
                    .Select(p => (int?)p.PatientId)
                    .FirstOrDefaultAsync();
            }

            var userResponse = _mapper.Map<ReadUserDTO>(user);
            var token = GenerateToken(user, patientId);

            return Ok(new
            {
                message = "Login successful",
                token,
                user = userResponse
            });
        }

        // GENERATE JWT TOKEN
        private string GenerateToken(User user, int? patientId)
        {
            var jwtSettings = _configuration.GetSection("JwtSettings");

            var secretKey = jwtSettings["SecretKey"]
                ?? throw new InvalidOperationException("JWT SecretKey is missing");

            var issuer = jwtSettings["Issuer"]
                ?? throw new InvalidOperationException("JWT Issuer is missing");

            var audience = jwtSettings["Audience"]
                ?? throw new InvalidOperationException("JWT Audience is missing");

            var duration = jwtSettings.GetValue<int>("DurationInMinutes");

            if (duration <= 0)
                throw new InvalidOperationException("JWT DurationInMinutes must be greater than zero");

            var key = Convert.FromBase64String(secretKey);
            var securityKey = new SymmetricSecurityKey(key);

            var credentials = new SigningCredentials(
                securityKey,
                SecurityAlgorithms.HmacSha256
            );

            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, user.UserId.ToString()),
                new Claim(ClaimTypes.Email, user.Email),
                new Claim(ClaimTypes.Role, user.Role)
            };

            if (patientId.HasValue)
            {
                claims.Add(new Claim("PatientId", patientId.Value.ToString()));
            }

            var token = new JwtSecurityToken(
                issuer: issuer,
                audience: audience,
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(duration),
                signingCredentials: credentials
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}