
using MaestrosAPI.Repository;
using MaestrosAPI.Models;

namespace MaestrosAPI.Service
{
    public class MaestroService : IMaestroService 
    {
        private readonly IMaestroRepository _repository;

        public MaestroService(IMaestroRepository repository)
        {
            _repository = repository;
        }

        public async Task Create(Maestro maestro)
        {
            await _repository.Create(maestro);
        }

        public async Task Delete(int id)
        {
            await _repository.Delete(id);
        }

        public async Task<IEnumerable<Maestro>> GetAll()
        {
            return await _repository.GetAll();
        }

        public async Task<Maestro?> GetById(int id)
        {
            return await _repository.GetById(id);
        }

        public async Task Update(Maestro maestro)
        {
            await _repository.Update(maestro);
        }


    }
}
