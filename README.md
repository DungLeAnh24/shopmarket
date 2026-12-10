# Shop Marketplace

Sàn TMĐT (Spring Boot + Angular). Giai đoạn 1: monolith.

- `infra/` – Docker Compose (MySQL/Oracle, Keycloak, Redis, MinIO, Mailpit)
- `backend/` – Spring Boot (CRUD sản phẩm mẫu)
- `frontend/` – Angular (danh sách sản phẩm)
- `docs/` – tài liệu, `SETUP_REPORT.md`

Khởi động hạ tầng: `cd infra; Copy-Item .env.example .env; docker compose --profile mysql up -d`

Chạy nhanh (không cần Docker): `cd backend; .\mvnw.cmd spring-boot:run` rồi `cd frontend; ng serve`. Chi tiết: `docs/ARCHITECTURE.md`.
