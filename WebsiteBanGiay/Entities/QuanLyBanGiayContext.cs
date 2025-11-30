using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace WebsiteBanGiay.Entities;

public partial class QuanLyBanGiayContext : DbContext
{
    public QuanLyBanGiayContext()
    {
    }

    public QuanLyBanGiayContext(DbContextOptions<QuanLyBanGiayContext> options)
        : base(options)
    {
    }

    public virtual DbSet<AccountList> AccountLists { get; set; }

    public virtual DbSet<Cart> Carts { get; set; }
    public virtual DbSet<FavoriteProduct> FavoriteProducts { get; set; }

    public virtual DbSet<OrderList> OrderLists { get; set; }

    public virtual DbSet<OrderVoucher> OrderVouchers { get; set; }

    public virtual DbSet<ProductImage> ProductImage { get; set; }

    public virtual DbSet<ProductList> ProductLists { get; set; }

    public virtual DbSet<PurchaseList> PurchaseLists { get; set; }

    public virtual DbSet<Size> Sizes { get; set; }

    public virtual DbSet<VoucherList> VoucherLists { get; set; }

    public virtual DbSet<VoucherUser> VoucherUser { get; set; }

    public virtual DbSet<FlashSale> FlashSales { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        => optionsBuilder.UseSqlServer("Name=ConnectionStrings:DefaultConnection");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<AccountList>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__account___3213E83F9D396888");

            entity.ToTable("account_list");

            entity.Property(e => e.Id).HasColumnName("id");

            entity.Property(e => e.Email)
                .HasMaxLength(255)
                .HasColumnName("email");
            // .IsUnicode(false) // nếu muốn

            entity.Property(e => e.SoDienThoai)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("so_dien_thoai");

            entity.Property(e => e.MatKhau)
                .HasMaxLength(255)                // tăng lên cho hash
                .IsUnicode(false)                 // hash/bcrypt thường ascii
                .HasColumnName("mat_khau");

            entity.Property(e => e.TenTaiKhoan)
                .HasMaxLength(255)
                .HasColumnName("ten_tai_khoan");

            entity.Property(e => e.GioiTinh)
                .HasMaxLength(10)
                .HasColumnName("gioi_tinh");

            entity.Property(e => e.NgaySinh)
                .HasColumnType("date")            // quan trọng cho DateOnly
                .HasColumnName("ngay_sinh");

            entity.Property(e => e.Address)
                .HasMaxLength(255)
                .HasColumnName("address");

            entity.Property(e => e.Anh)
                .HasMaxLength(255)
                .HasColumnName("anh");

            entity.Property(e => e.LoaiTaiKhoan)
                .HasMaxLength(250)
                .HasColumnName("loai_tai_khoan");

            entity.Property(e => e.CreatedAt)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("created_at");

            entity.Property(e => e.UpdatedAt)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("updated_at");
        });

        modelBuilder.Entity<Cart>(entity =>
        {
            entity.HasKey(e => e.Stt).HasName("PK__cart__DDDF328E44BB25D0");

            entity.ToTable("cart");

            entity.Property(e => e.Stt).HasColumnName("stt");
            entity.Property(e => e.CustomerId)
                .HasColumnName("customerId");
            entity.Property(e => e.AnhSanPham)
                .HasMaxLength(255)
                .HasColumnName("anh_san_pham");
            entity.Property(e => e.Price).HasColumnName("price");
            entity.Property(e => e.ProductId)
                .HasMaxLength(20)
                .IsUnicode(false);
            entity.Property(e => e.Size)
                .HasMaxLength(255)
                .HasColumnName("size");
            entity.Property(e => e.SoLuong).HasColumnName("so_luong");
            entity.Property(e => e.TenKhachHang)
                .HasMaxLength(255)
                .HasColumnName("ten_khach_hang");
            entity.Property(e => e.TenSanPham)
                .HasMaxLength(255)
                .HasColumnName("ten_san_pham");

            // --- mapping thêm mới ---
            entity.Property(e => e.CreatedAt)
                .HasDefaultValueSql("GETUTCDATE()");

            entity.Property(e => e.LastCheckedAt);

            entity.Property(e => e.IsPriceStale)
                .HasDefaultValue(false);

            entity.Property(e => e.OriginalPrice)
                .HasColumnType("decimal(18,2)");


            entity.HasOne(d => d.Product).WithMany(p => p.Carts)
                .HasForeignKey(d => d.ProductId)
                .HasConstraintName("FK_giohang_sanpham");

            entity.HasOne(d => d.Customer)   // navigation trong Cart
                .WithMany(p => p.Carts)      // navigation trong AccountList
                .HasForeignKey(d => d.CustomerId)
                .HasConstraintName("FK_cart_accountlist");
        });

        modelBuilder.Entity<FavoriteProduct>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__favorite_products__DDDF328EAA67R0");

            entity.ToTable("favorite_products");

            entity.Property(e => e.Id).HasColumnName("Id");
            entity.Property(e => e.UserId).HasColumnName("UserId");
            entity.Property(e => e.ProductId)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasColumnName("ProductId");
            entity.Property(e => e.CreatedAt)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("CreatedAt");

            // Unique constraint (UserId, ProductId)
            entity.HasIndex(e => new { e.UserId, e.ProductId })
                .IsUnique()
                .HasDatabaseName("UQ_User_Product");

            // FK UserId -> account_list(Id)
            entity.HasOne(e => e.User)                   // <-- dùng navigation 1-1 ở con
                  .WithMany(u => u.FavoriteProducts)     // <-- trỏ vào collection ở cha
                  .HasForeignKey(e => e.UserId)
                  .OnDelete(DeleteBehavior.Cascade)
                  .HasConstraintName("FK_Favorite_User");

            // FK ProductId -> product_list(ProductId)
            entity.HasOne(e => e.Product)                // <-- dùng navigation 1-1 ở con
                  .WithMany(p => p.FavoriteProducts)     // <-- trỏ vào collection ở cha
                  .HasForeignKey(e => e.ProductId)
                  .OnDelete(DeleteBehavior.Cascade)
                  .HasConstraintName("FK_Favorite_Product");
        });


        modelBuilder.Entity<OrderList>(entity =>
        {
            entity.HasKey(e => e.MaDonHang).HasName("PK__order_li__0246C5EA7109E7C5");

            entity.ToTable("order_list");

            entity.Property(e => e.MaDonHang)
                .HasMaxLength(255)
                .HasColumnName("ma_don_hang");
            entity.Property(e => e.HoTenKhachHang)
                .HasMaxLength(255)
                .HasColumnName("ho_ten_khach_hang");
            entity.Property(e => e.IdKhachHang).HasColumnName("id_khach_hang");
            entity.Property(e => e.NgayTaoDon)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("ngay_tao_don");
            entity.Property(e => e.TongTien).HasColumnName("tong_tien");
            entity.Property(e => e.TrangThaiDonHang)
                .HasMaxLength(255)
                .HasColumnName("trang_thai_don_hang");
            entity.Property(e => e.RefundReason)
                .HasMaxLength(500)
                .HasColumnName("refund_reason");

            entity.HasOne(d => d.IdKhachHangNavigation).WithMany(p => p.OrderLists)
                .HasForeignKey(d => d.IdKhachHang)
                .HasConstraintName("FK_danhsachmuahang");
        });


        modelBuilder.Entity<OrderVoucher>(entity =>
        {
            // PK kép
            entity.HasKey(e => new { e.MaDonHang, e.VoucherId })
                  .HasName("PK_order_voucher__095039598SHFJSDK");

            entity.ToTable("order_voucher");

            entity.Property(e => e.MaDonHang)
                .HasMaxLength(255)
                .HasColumnName("ma_don_hang");

            entity.Property(e => e.VoucherId)
                .HasMaxLength(25)
                .IsUnicode(false)
                .HasColumnName("VoucherId");

            // FK: ma_don_hang -> order_list(ma_don_hang)
            entity.HasOne(d => d.Order)
                .WithMany(p => p.OrderVouchers)   // navigation collection trong OrderList
                .HasForeignKey(d => d.MaDonHang)
                .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("FK_OrderVoucher_Order");

            // FK: VoucherId -> voucher_list(VoucherId)
            entity.HasOne(d => d.Voucher)
                .WithMany(p => p.OrderVouchers)   // navigation collection trong VoucherList
                .HasForeignKey(d => d.VoucherId)
                .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("FK_OrderVoucher_Voucher");
        });


        modelBuilder.Entity<ProductImage>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_product_image_id");
            entity.ToTable("product_image");

            // Columns
            entity.Property(e => e.Id)
                .HasColumnName("Id");

            entity.Property(e => e.ProductId)
                .IsRequired()
                .HasMaxLength(50)
                .HasColumnName("ProductId");

            entity.Property(e => e.ImageUrl)
                .IsRequired()
                .HasMaxLength(500)
                .HasColumnName("ImageUrl");

            entity.Property(e => e.IsPrimary)
                .IsRequired()
                .HasColumnName("IsPrimary")
                .HasDefaultValue(false);

            entity.Property(e => e.DisplayOrder)
                .IsRequired()
                .HasColumnName("DisplayOrder")
                .HasDefaultValue(0);

            entity.Property(e => e.CreatedAt)
                .IsRequired()
                .HasColumnName("CreatedAt")
                .HasColumnType("datetime")
                .HasDefaultValueSql("(getdate())");

            // Indexes
            entity.HasIndex(e => e.ProductId)
                .HasDatabaseName("IX_product_image_product_id");

            entity.HasIndex(e => new { e.ProductId, e.DisplayOrder })
                .HasDatabaseName("IX_product_image_product_order");

            // Foreign Key Relationship
            entity.HasOne(e => e.Product)
                .WithMany(p => p.ProductImages)
                .HasForeignKey(e => e.ProductId)
                .HasConstraintName("FK_product_image_product_list")
                .OnDelete(DeleteBehavior.Cascade);

            // RECOMMENDED: Đảm bảo mỗi product chỉ có 1 ảnh primary
            entity.HasIndex(e => new { e.ProductId, e.IsPrimary })
                .IsUnique()
                .HasFilter("[is_primary] = 1")
                .HasDatabaseName("UX_product_image_primary_per_product");
        });

        modelBuilder.Entity<ProductList>(entity =>
        {
            entity.HasKey(e => e.ProductId).HasName("PK__product___B40CC6CDCBBD6059");

            entity.ToTable("product_list");

            entity.Property(e => e.ProductId)
                .HasMaxLength(20)
                .IsUnicode(false);
            entity.Property(e => e.CreatedAt)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("created_at");
            entity.Property(e => e.Detail)
                .HasColumnType("nvarchar(max)");

            entity.Property(e => e.Image).HasMaxLength(255);
            entity.Property(e => e.ProductKind).HasMaxLength(255);
            entity.Property(e => e.ProductName).HasMaxLength(255);
            entity.Property(e => e.Sale).HasMaxLength(255);
            entity.Property(e => e.UpdatedAt)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("updated_at");
            entity.HasMany(e => e.ProductImages)
                .WithOne(e => e.Product)
                .HasForeignKey(e => e.ProductId)
                .HasConstraintName("FK_product_image_product_list")
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<PurchaseList>(entity =>
        {
            entity.HasKey(e => e.Stt).HasName("PK__purchase__DDDF328EC0D43A84");

            entity.ToTable("purchase_list");

            entity.Property(e => e.Stt).HasColumnName("stt");
            entity.Property(e => e.AnhSanPham)
                .HasMaxLength(255)
                .HasColumnName("anh_san_pham");
            entity.Property(e => e.MaDonHang)
                .HasMaxLength(255)
                .HasColumnName("ma_don_hang");
            entity.Property(e => e.MaSanPham)
                .HasMaxLength(255)
                .HasColumnName("ma_san_pham");
            entity.Property(e => e.Price).HasColumnName("price");
            entity.Property(e => e.Size)
                .HasMaxLength(255)
                .HasColumnName("size");
            entity.Property(e => e.SoLuong).HasColumnName("so_luong");
            entity.Property(e => e.TenKhachHang)
                .HasMaxLength(255)
                .HasColumnName("ten_khach_hang");
            entity.Property(e => e.TenSanPham)
                .HasMaxLength(255)
                .HasColumnName("ten_san_pham");
            entity.Property(e => e.ThoiGianMua)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("thoi_gian_mua");

            entity.HasOne(d => d.MaDonHangNavigation).WithMany(p => p.PurchaseLists)
                .HasForeignKey(d => d.MaDonHang)
                .HasConstraintName("FK_muahang_order");
        });

        modelBuilder.Entity<Size>(entity =>
        {
            entity.HasKey(e => e.Stt).HasName("PK__size__DDDF328E56EDFBCA");

            entity.ToTable("size");

            entity.Property(e => e.Stt).HasColumnName("stt");
            entity.Property(e => e.ProductId)
                .HasMaxLength(20)
                .IsUnicode(false);
            entity.Property(e => e.Sizes)
                .HasMaxLength(255)
                .HasColumnName("Size");

            entity.HasOne(d => d.Product).WithMany(p => p.Sizes)
                .HasForeignKey(d => d.ProductId)
                .HasConstraintName("FK_size_product");
        });

        modelBuilder.Entity<VoucherList>(entity =>
        {
            entity.HasKey(e => e.VoucherId).HasName("PK__voucher___3AEE79217D2BCCAD");

            entity.ToTable("voucher_list");

            entity.HasKey(e => e.VoucherId);

            entity.Property(e => e.VoucherId)
                .HasMaxLength(25)
                .IsUnicode(false);

            entity.Property(e => e.TypeVoucher)
                .HasMaxLength(20)
                .IsUnicode(false)
                .IsRequired(); // "percent" hoặc "amount"

            entity.Property(e => e.ValueVoucher)
                .HasColumnType("decimal(18,2)")
                .IsRequired();

            entity.Property(e => e.DescriptionVoucher)
                .HasMaxLength(255);

            entity.Property(e => e.StartDate)
                .HasColumnType("datetime");

            entity.Property(e => e.EndDate)
                .HasColumnType("datetime");

            entity.Property(e => e.SoLuong)
                .IsRequired();

            entity.Property(e => e.IsActive)
                .HasColumnType("bit")
                .HasDefaultValue(true);

            // Quan hệ 1-n với VoucherUser (nếu có bảng này)
            entity.HasMany(e => e.VouchersUser)
                  .WithOne(v => v.Voucher)
                  .HasForeignKey(v => v.VoucherId);
        });

        modelBuilder.Entity<VoucherUser>(entity =>
        {
            entity.ToTable("voucher_user");

            entity.HasKey(e => new { e.VoucherId, e.CustomerId });

            //entity.HasIndex(e => new { e.VoucherId, e.CustomerId })
            //      .IsUnique()
            //      .HasDatabaseName("UQ_voucher_user");

            entity.Property(e => e.VoucherId)
                .HasMaxLength(25)
                .IsUnicode(false);

            entity.Property(e => e.CustomerId)
                .HasColumnName("customerId");

            entity.HasIndex(x => new { x.CustomerId, x.VoucherId })
                .IsUnique()
                .HasDatabaseName("UX_voucher_user_customer_voucher");

            entity.Property(e => e.Status)
                .HasColumnName("status")
                .IsRequired()
                .HasDefaultValue(0);

            // Quan hệ FK với VoucherList
            entity.HasOne(d => d.Voucher)
                .WithMany(p => p.VouchersUser)
                .HasForeignKey(d => d.VoucherId)
                .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("FK_VoucherId");

            // Quan hệ FK với AccountList
            entity.HasOne(d => d.Account)
                .WithMany(p => p.VoucherUsers)
                .HasForeignKey(d => d.CustomerId)
                .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("FK_CustomerId");
        });

        modelBuilder.Entity<FlashSale>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__flash_sale__3213E83F123ABC45");

            entity.ToTable("flash_sale");

            entity.Property(e => e.Id).HasColumnName("id");

            entity.Property(e => e.ProductId)
                .IsRequired()
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasColumnName("product_id");

            entity.Property(e => e.FlashSalePrice)
                .IsRequired()
                .HasColumnName("flash_sale_price");

            entity.Property(e => e.StartTime)
                .IsRequired()
                .HasColumnType("datetime")
                .HasColumnName("start_time");

            entity.Property(e => e.EndTime)
                .IsRequired()
                .HasColumnType("datetime")
                .HasColumnName("end_time");

            entity.Property(e => e.CreatedAt)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("created_at");

            // Index để tối ưu truy vấn
            entity.HasIndex(e => e.ProductId)
                .HasDatabaseName("IX_flash_sale_product_id");

            entity.HasIndex(e => e.EndTime)
                .HasDatabaseName("IX_flash_sale_end_time");

            // FK: ProductId -> product_list(ProductId)
            entity.HasOne(d => d.Product)
                .WithMany()
                .HasForeignKey(d => d.ProductId)
                .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("FK_FlashSale_Product");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
