using MaestrosAPI.Models;
using MaestrosAPI.Service;
using Microsoft.AspNetCore.Mvc;


namespace MaestrosAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MaestrosController : ControllerBase
    {
        private readonly IMaestroService _service;

        //Constructor de la clase
        public MaestrosController(IMaestroService service)
        {
            _service = service;
        }



        [HttpGet]
        public async Task<IEnumerable<Maestro>> GetAll()
        {
            return await _service.GetAll();
        }
        [HttpGet("{id}")]
        public async Task<Maestro?> GetById(int id)
        {
            return await _service.GetById(id);
        }

        [HttpPut("{id}")]
        public async Task Update(int id, [FromBody] Maestro maestro)
        {
            maestro.idMaestro = id;
            await _service.Update(maestro);
        }

        [HttpPost]
        public async Task Create([FromBody] Maestro maestro)
        {
            await _service.Create(maestro);
        }

        [HttpDelete("{id}")]
        public async Task Delete(int id)
        {
            await _service.Delete(id);
        }

    }
}
