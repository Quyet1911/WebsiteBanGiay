using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;
using WebsiteBanGiay.Model;
using WebsiteBanGiay.Models;

namespace WebsiteBanGiay.Services;
public class JwtTokenService
{
    private readonly IConfiguration _cfg;
    public JwtTokenService(IConfiguration cfg) => _cfg = cfg;

    public string CreateToken(AccountModel acc)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_cfg["Jwt:Key"]!));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var claims = new List<Claim>
        {
            new(ClaimTypes.NameIdentifier, acc.Id.ToString()),
            new(ClaimTypes.Email, acc.Email ?? acc.SoDienThoai ?? ""),
            new(ClaimTypes.Name, string.IsNullOrWhiteSpace(acc.TenTaiKhoan) ? (acc.Email ?? acc.SoDienThoai ?? "") : acc.TenTaiKhoan),
            new Claim(ClaimTypes.Role, string.IsNullOrEmpty(acc.LoaiTaiKhoan) ? "User" : acc.LoaiTaiKhoan)

        };

        var token = new JwtSecurityToken(
            issuer: _cfg["Jwt:Issuer"],
            audience: _cfg["Jwt:Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddDays(7),
            signingCredentials: creds);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
