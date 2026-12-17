using Microsoft.AspNetCore.Mvc;
using MediSlot.Models;
using Microsoft.AspNetCore.Authorization;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace MediSlot.Controllers
{
    [Route("Doctor")]
    [ApiController]
    [Authorize(Roles = "Doctor")]
    public class DoctorController : ControllerBase
    {



        DBclss dbobj = new DBclss();

        // GET DOCTOR PROFILE
        [HttpGet]
        [Route("GetProfile/{id}")]
        public IActionResult GetProfile(int id)
        {
            Doctorclss result = dbobj.SelectDoctorDB(id);

            return Ok(result);
        }



        // GET: api/<DoctorController>
        [HttpGet]
        public IEnumerable<string> Get()
        {
            return new string[] { "value1", "value2" };
        }

        
    }
}
