-- MySQL. Giữ SQL đơn giản, tên bảng/cột ngắn, chữ thường (dễ chuyển Oracle).
CREATE TABLE products (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(200)   NOT NULL,
    description VARCHAR(2000),
    price       DECIMAL(15, 2) NOT NULL,
    stock       INT            NOT NULL,
    created_at  TIMESTAMP      NOT NULL
);

INSERT INTO products (name, description, price, stock, created_at)
VALUES ('Tai nghe Bluetooth', 'Hàng mẫu', 350000, 50, CURRENT_TIMESTAMP),
       ('Áo thun nam', 'Hàng mẫu', 120000, 200, CURRENT_TIMESTAMP);
