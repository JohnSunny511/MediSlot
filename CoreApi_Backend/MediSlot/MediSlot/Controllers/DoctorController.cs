using Microsoft.AspNetCore.Mvc;
using MediSlot.Models;
using Microsoft.AspNetCore.Authorization;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace MediSlot.Controllers
{
    [Route("Doctor")]
    [ApiController]
    [Authorize]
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



        


        [HttpGet]
        [Route("GetAllDoctors")]
        public List<Doctorclss> GetAllDoctors()
        {
            List<Doctorclss> lst = new List<Doctorclss>();

            lst = dbobj.SelectAllDoctorsDB();

            return lst;
        }



        [HttpGet]
        [Route("GetDoctorById/{id}")]
        public Doctorclss GetDoctorById(int id)
        {
            return dbobj.SelectDoctorDB(id);
        }




        [HttpGet]
        [Route("SearchDoctors/{specialization}")]
        public List<Doctorclss> SearchDoctors(string specialization)
        {
            return dbobj.SearchDoctorsDB(specialization);
        }


    }
}
