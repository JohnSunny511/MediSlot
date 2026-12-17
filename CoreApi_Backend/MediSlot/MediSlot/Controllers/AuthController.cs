using MediSlot.DTOs;
using MediSlot.Models;
using Microsoft.AspNetCore.Mvc;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace MediSlot.Controllers
{
    [Route("Auth")]
    [ApiController]
    public class AuthController : ControllerBase
    {

        DBclss dbobj = new DBclss();

        private readonly IConfiguration _configuration;

        public AuthController(IConfiguration configuration)
        {
            _configuration = configuration;
        }


        // PATIENT REGISTRATION
        [HttpPost]
        [Route("PatientRegister")]
        public IActionResult PatientRegister([FromBody] PatientRegisterDTO obj)
        {
            string result = dbobj.InsertPatientDB(obj);

            if (result.StartsWith("Patient registered"))
            {
                return Ok(new { message = result });
            }
            else
            {
                return BadRequest(new { message = result });
            }
        }


        // DOCTOR REGISTRATION
        [HttpPost]
        [Route("DoctorRegister")]
        public IActionResult DoctorRegister([FromBody] DoctorRegisterDTO obj)
        {
            string result = dbobj.InsertDoctorDB(obj);

            if (result.StartsWith("Doctor registered"))
            {
                return Ok(new { message = result });
            }
            else
            {
                return BadRequest(new { message = result });
            }
        }


        // LOGIN
        [HttpPost]
        [Route("Login")]
        public IActionResult Login([FromBody] LoginDTO obj)
        {
            Loginclss user = dbobj.LoginDB(obj);

            if (user != null)
            {
                var authClaims = new List<Claim>
                {
                    new Claim(ClaimTypes.NameIdentifier, user.reg_id.ToString()),
                    new Claim("reg_id", user.reg_id.ToString()),
                    new Claim(ClaimTypes.Role, user.role),
                    new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
                };

                var token = CreateToken(authClaims);

                TokenResponseDTO response = new TokenResponseDTO();

                response.token = new JwtSecurityTokenHandler().WriteToken(token);
                response.reg_id = user.reg_id;
                response.role = user.role;

                return Ok(response);
            }
            else
            {
                return Unauthorized("Invalid username or password");
            }
        }

        private JwtSecurityToken CreateToken(List<Claim> authClaims)
        {
            var authSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_configuration["JWT:Secret"]!)
            );

            int.TryParse(
                _configuration["JWT:TokenValidityInMinutes"],
                out int tokenValidityInMinutes
            );

            var token = new JwtSecurityToken
            (
                issuer: _configuration["JWT:ValidIssuer"],
                audience: _configuration["JWT:ValidAudience"],
                expires: DateTime.UtcNow.AddMinutes(tokenValidityInMinutes),
                claims: authClaims,
                signingCredentials: new SigningCredentials(
                    authSigningKey,
                    SecurityAlgorithms.HmacSha256
                )
            );

            return token;
        }


        // GET: api/<AuthController>
        [HttpGet]
        public IEnumerable<string> Get()
        {
            return new string[] { "value1", "value2" };
        }

        
    }
}
