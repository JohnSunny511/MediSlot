using MediSlot.DTOs;
using MediSlot.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace MediSlot.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class ConsultationController : ControllerBase
    {
        DBclss obj = new DBclss();

        [HttpPost]
        [Route("AddConsultation")]
        [Authorize(Roles = "Doctor")]
        public string AddConsultation(AddConsultationDTO data)
        {
            return obj.AddConsultationDB(data);
        }

        [HttpGet]
        [Route("GetPatientConsultations/{id}")]
        [Authorize(Roles = "Patient")]
        public List<Consultationclss> GetPatientConsultations(int id)
        {
            return obj.SelectPatientConsultationsDB(id);
        }

        [HttpGet]
        [Route("GetDoctorConsultations/{id}")]
        [Authorize(Roles = "Doctor")]
        public List<Consultationclss> GetDoctorConsultations(int id)
        {
            return obj.SelectDoctorConsultationsDB(id);
        }

    }
}
