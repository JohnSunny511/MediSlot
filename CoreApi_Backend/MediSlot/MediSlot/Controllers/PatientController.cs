using MediSlot.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace MediSlot.Controllers
{
    [Route("Patient")]
    [ApiController]
    [Authorize]
    public class PatientController : ControllerBase
    {


        DBclss dbobj = new DBclss();

        // GET PATIENT PROFILE
        [HttpGet]
        [Route("GetProfile/{id}")]
        [Authorize(Roles = "Patient")]
        public IActionResult GetProfile(int id)
        {
            Patientclss result = dbobj.SelectPatientDB(id);

            return Ok(result);
        }



        [Authorize(Roles = "Doctor")]
        [HttpGet]
        [Route("GetAllPatients")]
        public List<Patientclss> GetAllPatients()
        {
            List<Patientclss> lst = new List<Patientclss>();

            lst = dbobj.SelectAllPatientsDB();

            return lst;
        }


    }
}
