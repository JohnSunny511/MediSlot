using MediSlot.DTOs;
using MediSlot.Models;
using Microsoft.AspNetCore.Mvc;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace MediSlot.Controllers
{
    [Route("Auth")]
    [ApiController]
    public class AuthController : ControllerBase
    {

        DBclss dbobj = new DBclss();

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
            Loginclss result = dbobj.LoginDB(obj);

            if (result != null)
            {
                return Ok(new
                {
                    userId = result.reg_id,
                    username = result.username,
                    role = result.role,
                    message = "Login successful"
                });
            }
            else
            {
                return Ok(new { message = "Invalid login" });
            }
        }


        // GET: api/<AuthController>
        [HttpGet]
        public IEnumerable<string> Get()
        {
            return new string[] { "value1", "value2" };
        }

        
    }
}
