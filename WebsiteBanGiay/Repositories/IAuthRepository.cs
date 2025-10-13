using WebsiteBanGiay.Model;
using WebsiteBanGiay.Models;
namespace WebsiteBanGiay.Repositories
{
    public interface IAuthRepository
    {
        Task<(AccountModel account, string passwordHash)?> GetByUserNameAsync(string username);
        Task<AccountModel> RegisterAsync(AccountModel account, string password);
    }
}
