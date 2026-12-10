# SETUP REPORT

Ngày: 2026-12-09

## Máy
- Windows 10 Pro 19045, i3-10105F (4 nhân / 8 luồng), RAM 15,9 GB (trống ~5,7 GB sau khi dọn), ảo hoá BIOS: bật
- Ổ C trống ~13,7 GB, ổ D ~514 GB → cài đặt đặt ở D
- **DB đã chọn: MySQL 8.4** (RAM sát ngưỡng; chuyển Oracle sau bằng `--profile oracle`)
- `mysqld` cục bộ chiếm cổng 3306 → MySQL Docker map ra **3307**
- `~/.wslconfig`: giới hạn WSL2 6 GB RAM, 4 CPU, swap 2 GB

## Công cụ
| Công cụ | Phiên bản | Trạng thái |
|---|---|---|
| Git | 2.56.1 | có sẵn |
| JDK | OpenJDK 21.0.2 (JAVA_HOME đúng) | có sẵn |
| Node / npm | 22.23.5 / 10.9.9 | có sẵn |
| IntelliJ IDEA | đang chạy | có sẵn |
| Maven | 3.9.16 | cài mới, `D:\Tools\apache-maven-3.9.16` (thêm vào PATH user) |
| Angular CLI | npm global | cài mới |
| DBeaver CE | 26.3.0 | cài mới, D:\Tools\DBeaver |
| Bruno | 4.4.0 | cài mới (winget, vị trí mặc định trên C) |
| WSL2 | 3.0.5 | đã chạy (WSL2) |
| Docker Desktop | 4.102.0 | engine 29.10.1; app ở C:\Program Files\Docker, **ảnh đĩa đã chuyển sang D:\Docker\data** |
| VS Code | - | bỏ qua (tuỳ chọn) |

## Container
Đã chạy (2026-12-10), profile mysql:
| Container | Cổng host | Kiểm tra |
|---|---|---|
| shop-mysql (8.4) | 3307 | healthy, user shop truy cập được, Flyway V1 đã áp dụng |
| shop-keycloak | 8180 | HTTP 200, đăng nhập admin OK |
| shop-redis | 6379 | PONG |
| shop-minio | 9000 / 9001 | health 200, console 200 |
| shop-mailpit | 1025 / 8025 | healthy, web 200 |

Ghi chú: `minio/minio` đã bị gỡ khỏi Docker Hub/quay.io nên compose dùng `cgr.dev/chainguard/minio:latest`. Backend profile mysql chạy được, GET sản phẩm trả dữ liệu, POST không token trả 401.

## Code base khởi tạo (2026-12-10)
- `backend/`: Spring Boot 4.2 / Java 21, Product CRUD, Flyway theo vendor, profile h2 (mặc định) và mysql. `mvnw test` đạt; đã chạy thật và gọi thử API (list/create/validation 400/404).
- `frontend/`: Angular 22, trang danh sách sản phẩm, `ng build` đạt (chưa chạy `ng serve` cùng backend).
- `docs/ARCHITECTURE.md`: mô tả cấu trúc và cách đọc code.

## Việc còn lại
1. DBeaver: kết nối localhost:3307, DB shop, user shop (thao tác giao diện)
2. Tạo realm `shop` + client trong Keycloak; ghim tag Keycloak/MinIO/Mailpit (đang dùng latest)
3. Thư mục cũ `C:\Users\Admin\AppData\Local\Docker\wsl\disk\docker_data.vhdx` (~1,4 GB) có thể là bản cũ sau khi chuyển; xoá khi người dùng đồng ý
4. git commit (khi người dùng đồng ý)
