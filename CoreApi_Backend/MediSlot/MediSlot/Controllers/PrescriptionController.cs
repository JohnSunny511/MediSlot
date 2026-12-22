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
    public class PrescriptionController : ControllerBase
    {
        DBclss obj = new DBclss();

        [HttpPost]
        [Route("CreatePrescription")]
        [Authorize(Roles = "Doctor")]
        public int CreatePrescription(PrescriptionCreateDTO data)
        {
            return obj.CreatePrescriptionDB(data);
        }

        [HttpPost]
        [Route("AddPrescriptionItem")]
        [Authorize(Roles = "Doctor")]
        public string AddPrescriptionItem(PrescriptionItemDTO data)
        {
            return obj.AddPrescriptionItemDB(data);
        }

        [HttpGet]
        [Route("GetPatientPrescriptions/{id}")]
        [Authorize(Roles = "Patient")]
        public List<Prescriptionclss> GetPatientPrescriptions(int id)
        {
            return obj.SelectPatientPrescriptionsDB(id);
        }

        [HttpGet]
        [Route("GetPrescriptionById/{id}")]
        public List<Prescriptionclss> GetPrescriptionById(int id)
        {
            return obj.SelectPrescriptionByIdDB(id);
        }


    }
}
