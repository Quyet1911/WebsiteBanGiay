using Microsoft.EntityFrameworkCore;
using WebsiteBanGiay.Entities;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using WebsiteBanGiay.Services;
using WebsiteBanGiay.Repositories;
using WebsiteBanGiay.Repositories.Detail;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var key = Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!);


builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
    });


builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,

            ValidIssuer = builder.Configuration["Jwt:Issuer"],
            ValidAudience = builder.Configuration["Jwt:Audience"],
            IssuerSigningKey = new SymmetricSecurityKey(key)
        };
    });

// Đăng ký JwtTokenService để sinh token
builder.Services.AddSingleton<JwtTokenService>();

// Đăng ký EmailService để gửi OTP
builder.Services.AddScoped<IEmailService, EmailService>();

// Đăng ký OrderService để xử lý đơn hàng
builder.Services.AddScoped<IOrderService, OrderService>();

// Đăng ký CheckoutService để xử lý thanh toán
builder.Services.AddScoped<ICheckoutService, CheckoutService>();

// Đăng ký Repository
builder.Services.AddScoped<IAuthRepository, AuthRepository>();
builder.Services.AddScoped(typeof(IRepository<ProductList, string>), typeof(CRUDRepository<ProductList, string>));
builder.Services.AddScoped<IFlashSaleRepository, FlashSaleRepository>();
// Đăng ký Repository

// Đăng ký Background Service để tự động xóa FlashSale hết hạn
builder.Services.AddHostedService<FlashSaleCleanupService>();





builder.Services.AddDbContext<QuanLyBanGiayContext>(option => option.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddCors(option =>
{
    option.AddPolicy("AllowFE", policy =>
    {
        policy.WithOrigins("http://localhost:5173", "https://localhost:5173").AllowAnyHeader().AllowAnyMethod();   //thay domain thành domain c?a FE
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage();
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowFE");

app.UseStaticFiles();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
