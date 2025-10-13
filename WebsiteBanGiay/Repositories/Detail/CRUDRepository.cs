using Microsoft.Data.SqlClient;
using WebsiteBanGiay.Models;
using Dapper;

namespace WebsiteBanGiay.Repositories.Detail
{
    public class CRUDRepository<T, TKey> : IRepository<T, TKey> where T : class
    {
        private readonly string _connStr;
        private readonly string _tableName;
        public CRUDRepository(IConfiguration configuration)
        {
            _connStr = configuration.GetConnectionString("DefaultConnection");
            _tableName = typeof(T).Name; // Giả sử tên bảng trùng với tên lớp
        }

        public async Task<IEnumerable<T>> GetAllAsync()
        {
            using (var conn = new SqlConnection(_connStr))
            {
                await conn.OpenAsync();
                var query = $"SELECT * FROM {_tableName}";
                return await conn.QueryAsync<T>(query); // This requires the Dapper library
            }
        }

        public async Task<T> GetByIdAsync(TKey id)
        {
            using (var conn = new SqlConnection(_connStr))
            {
                await conn.OpenAsync();
                var query = $"SELECT * FROM {_tableName} WHERE Id = @Id";
                return await conn.QuerySingleOrDefaultAsync<T>(query, new { Id = id }); // This requires the Dapper library
            }
        }
        public async Task AddAsync(T entity)
        {
            using (var conn = new SqlConnection(_connStr))
            {
                await conn.OpenAsync();
                var properties = typeof(T).GetProperties()
                    .Where(p => p.Name != "Id" && p.CanWrite)
                    .Select(p => p.Name);
                var columns = string.Join(", ", properties);
                var parameters = string.Join(", ", properties.Select(p => $"@{p}"));
                var query = $"INSERT INTO {_tableName} ({columns}) VALUES ({parameters})";
                await conn.ExecuteAsync(query, entity);
            }
        }
        public async Task UpdateAsync(T entity)
        {
            using (var conn = new SqlConnection(_connStr))
            {
                await conn.OpenAsync();
                var properties = typeof(T).GetProperties()
                    .Where(p => p.Name != "Id" && p.CanWrite)
                    .Select(p => $"{p.Name} = @{p.Name}");
                var setClause = string.Join(", ", properties);
                var query = $"UPDATE {_tableName} SET {setClause} WHERE Id = @Id";
                await conn.ExecuteAsync(query, entity);
            }
        }
        public async Task DeleteAsync(TKey id)
        {
            using (var connection = new SqlConnection(_connStr))
            {
                await connection.OpenAsync();
                var query = $"DELETE FROM {_tableName} WHERE Id = @Id";
                await connection.ExecuteAsync(query, new { Id = id });
            }
        }
    }
}
