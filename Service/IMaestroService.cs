using MaestrosAPI.Models;

namespace MaestrosAPI.Service
{
    public interface IMaestroService
    {
        Task<IEnumerable<Maestro>> GetAll();

        Task<Maestro?> GetById(int id);

        Task Create(Maestro maestro);

        Task Update(Maestro maestro);

        Task Delete(int id);
    }
}
