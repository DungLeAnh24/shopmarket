# Kiến trúc – giai đoạn 1 (monolith)

## Tổng quan
```
Angular (4200) --/api proxy--> Spring Boot (8080) --> MySQL (3307) | H2 (profile mặc định)
                                   |-- JWT từ Keycloak (8180)
                                   |-- Redis (6379)   cache/session (chưa dùng)
                                   |-- MinIO (9000)   ảnh sản phẩm (chưa dùng)
                                   '-- Mailpit (1025) email dev (chưa dùng)
```

## Backend (`backend/`, Spring Boot 4.2, Java 21, Maven, package gốc `com.shop`)
- **Package theo tính năng** (không theo tầng): `com.shop.<module>` chứa entity, repository, service, controller, DTO.
  Sau này tách microservice chỉ cần tách theo module.
  - Đã có: `product` (CRUD mẫu – đọc module này đầu tiên), `common` (exception, handler lỗi RFC 7807), `config` (bảo mật).
  - Dự kiến: `user`, `shop` (người bán), `cart`, `order`, `payment`, `review`.
- **DTO là record** (`ProductRequest` có validation, `ProductResponse`); không trả entity ra ngoài.
- **Flyway quản lý schema**, Hibernate chỉ `validate`. Migration theo từng DB:
  `db/migration/{h2,mysql,oracle}` (Flyway tự chọn theo driver). Muốn đổi bảng: thêm `V2__...sql` ở **cả ba** thư mục.
- **Chuyển MySQL → Oracle**: dùng `GenerationType.IDENTITY`, không native SQL riêng DB, tên bảng/cột ngắn chữ thường.
  Thư mục `oracle/` đã có sẵn bản V1 (chưa kiểm thử). Cần thêm driver `ojdbc` + `application-oracle.yml` khi chuyển.
- **Profile**
  - `h2` (mặc định): không cần Docker, security tắt, H2 console `/h2-console`. Dữ liệu mất khi tắt app.
  - `mysql`: `--spring.profiles.active=mysql`, cần `infra` chạy; bảo mật JWT bật (issuer `http://localhost:8180/realms/shop`).
- **Bảo mật**: resource server JWT. GET `/api/products/**`, Swagger, `/actuator/health` công khai; còn lại cần token.
  Role lấy từ `realm_access.roles` của Keycloak -> `ROLE_xxx`. Ghi sản phẩm (POST/PUT/DELETE) chỉ cho `SELLER`/`ADMIN`.
- API docs: http://localhost:8080/swagger-ui.html

## Frontend (`frontend/`, Angular 22, standalone, SCSS)
- Route lazy-load trong `src/app/app.routes.ts`; mỗi tính năng một thư mục (`products/`).
- `proxy.conf.json` chuyển `/api` sang `localhost:8080` khi `ng serve` (không cần CORS).

## Đăng nhập (Keycloak)
- Realm `shop` tạo bằng `infra/keycloak/setup-realm.ps1` (chạy lại an toàn). Client công khai `shop-web` (Authorization Code + PKCE), role `BUYER`/`SELLER`/`ADMIN`.
- User dev (mật khẩu `Shop@123`): `buyer1` (BUYER), `seller1` (BUYER+SELLER), `admin1` (cả ba). Người tự đăng ký mặc định là BUYER.
- Frontend: `src/app/auth/` (`AuthService`, interceptor gắn Bearer token, `roleGuard`). Route `/products/new` chỉ SELLER/ADMIN.
- Keycloak admin console: http://localhost:8180 (tài khoản trong `infra/.env`).

## Chạy thử
```
# backend (không cần Docker)
cd backend; .\mvnw.cmd spring-boot:run
# frontend
cd frontend; ng serve     # http://localhost:4200
```

## Việc tiếp theo (sau khi có Docker)
1. `infra`: `docker compose --profile mysql up -d`
2. Chạy backend với profile `mysql` (`.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=mysql"`)
3. (đã xong) realm `shop` + đăng nhập
4. MinIO: upload ảnh sản phẩm; Redis: cache danh sách; Mailpit: email đơn hàng
5. Module `user`, `cart`, `order`...