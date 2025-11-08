-- Migration: Create flash_sale table
-- Tạo bảng flash_sale để lưu trữ các sản phẩm flashsale với thời hạn 10 giờ

CREATE TABLE flash_sale (
    id INT IDENTITY(1,1) PRIMARY KEY,
    product_id VARCHAR(20) NOT NULL,
    flash_sale_price FLOAT NOT NULL,
    start_time DATETIME NOT NULL,
    end_time DATETIME NOT NULL,
    created_at DATETIME NOT NULL DEFAULT GETDATE(),

    -- Foreign key constraint
    CONSTRAINT FK_FlashSale_Product FOREIGN KEY (product_id)
        REFERENCES product_list(ProductId) ON DELETE CASCADE
);

-- Indexes để tối ưu truy vấn
CREATE INDEX IX_flash_sale_product_id ON flash_sale(product_id);
CREATE INDEX IX_flash_sale_end_time ON flash_sale(end_time);

-- Thêm comments
EXEC sp_addextendedproperty
    @name = N'MS_Description',
    @value = N'Bảng lưu trữ các sản phẩm flash sale với thời hạn 10 giờ',
    @level0type = N'SCHEMA', @level0name = N'dbo',
    @level1type = N'TABLE',  @level1name = N'flash_sale';
