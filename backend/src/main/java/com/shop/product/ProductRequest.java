package com.shop.product;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

/** Dữ liệu client gửi lên khi tạo/sửa sản phẩm. */
public record ProductRequest(
        @NotBlank @Size(max = 200) String name,
        @Size(max = 2000) String description,
        @NotNull @DecimalMin("0.0") BigDecimal price,
        @Min(0) int stock) {
}
