namespace WebsiteBanGiay.Repositories
{
    public interface IRepository<T, TKey> where T : class
    {
        public Task<IEnumerable<T>> GetAllAsync();
        public Task<T> GetByIdAsync(TKey id);
        public Task AddAsync(T entity);
        Task UpdateAsync(T entity);
        Task DeleteAsync(TKey id);
    }
}
