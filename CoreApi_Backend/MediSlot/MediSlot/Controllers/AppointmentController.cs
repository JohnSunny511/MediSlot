using MediSlot.DTOs;
using MediSlot.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace MediSlot.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AppointmentController : ControllerBase
    {
        DBclss obj = new DBclss();

        [HttpPost]
        [Route("BookAppointment")]
        [Authorize(Roles = "Patient")]
        public string BookAppointment(BookAppointmentDTO data)
        {
            return obj.BookAppointmentDB(data);
        }

        [HttpGet]
        [Route("GetPatientAppointments/{id}")]
        [Authorize(Roles = "Patient")]
        public List<Appointmentclss> GetPatientAppointments(int id)
        {
            return obj.SelectPatientAppointmentsDB(id);
        }

        [HttpGet]
        [Route("GetDoctorAppointments/{id}")]
        [Authorize(Roles = "Doctor")]
        public List<Appointmentclss> GetDoctorAppointments(int id)
        {
            return obj.SelectDoctorAppointmentsDB(id);
        }

        [HttpGet]
        [Route("GetAppointmentById/{id}")]
        public Appointmentclss GetAppointmentById(int id)
        {
            return obj.SelectAppointmentDB(id);
        }

        [HttpPut]
        [Route("UpdateAppointmentStatus")]
        [Authorize(Roles = "Doctor")]
        public string UpdateAppointmentStatus(UpdateAppointmentStatusDTO data)
        {
            return obj.UpdateAppointmentStatusDB(data);
        }


    }
}
