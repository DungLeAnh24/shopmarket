package com.shop.product;

import java.math.BigDecimal;

/** Dữ liệu trả về client (không lộ entity trực tiếp). */
public record ProductResponse(Long id, String name, String description, BigDecimal price, int stock) {
    static ProductResponse from(Product p) {
        return new ProductResponse(p.getId(), p.getName(), p.getDescription(), p.getPrice(), p.getStock());
    }
}
