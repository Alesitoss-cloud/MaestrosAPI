using MaestrosAPI.Models;
using Dapper;
using System.Data.SqlClient;

namespace MaestrosAPI.Repository
{
    public class MaestroRepository : IMaestroRepository
    {
        //Crear nuestro connection sql
        private readonly string cadenaSQL;

        //crear constructor
        public MaestroRepository(IConfiguration config)
        {
            cadenaSQL = config.GetConnectionString("CadenaSQL");
        }




        // Get 
        public async Task<IEnumerable<Maestro>> GetAll()
        {
            using var con = new SqlConnection(cadenaSQL);

            var query = "SELECT * FROM Maestros";

            return await con.QueryAsync<Maestro>(query);
        }

        public async Task<Maestro> GetById(int id)
        {
            using var con = new SqlConnection(cadenaSQL);
            var query = "SELECT * FROM Maestros WHERE idMaestro=@idMaestro";

            return await con.QueryFirstOrDefaultAsync<Maestro>(query, new { idMaestro = id });
            //throw new NotImplementedException();
        }

        public async Task Update(Maestro maestro)
        {
            using var con = new SqlConnection(cadenaSQL);

            var query = @"UPDATE Maestros
                          SET nombre=@nombre,
                              apellidoP=@apellidoP,
                              apellidoM=@apellidoM,
                              matricula=@matricula,
                              materia=@materia,
                              salon=@salon,
                              correo=@correo,
                              numeroTelefono=@numeroTelefono,
                              direccion=@direccion
                          WHERE idMaestro=@idMaestro";

            await con.ExecuteAsync(query, maestro);
            //throw new NotImplementedException();
        }

        public async Task Create(Maestro maestro)
        {
            using var con = new SqlConnection(cadenaSQL);

            var query = @"INSERT INTO Maestros
                    (nombre, apellidoP, apellidoM, matricula, materia, salon, correo, numeroTelefono, direccion)
                    VALUES
                    (@nombre, @apellidoP, @apellidoM, @matricula, @materia, @salon, @correo, @numeroTelefono, @direccion)";

            await con.ExecuteAsync(query, maestro);
        }

        public async Task Delete(int id)
        {
            using var con = new SqlConnection(cadenaSQL);

            var query = "DELETE FROM Maestros WHERE idMaestro=@idMaestro";

            await con.ExecuteAsync(query, new { idMaestro = id });
            //throw new NotImplementedException();
        }
    }
}
