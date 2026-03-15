# SQL API Interview Playground

Mini backend Node.js + TypeScript để luyện SQL trong bối cảnh API thực tế.

## Công nghệ
- Express
- PostgreSQL (`pg`)
- Zod (validation)
- Swagger UI (OpenAPI)
- Jest + Supertest (testing)

## Kiến trúc
Project theo layered pattern:
- `modules/*`: `route -> controller -> service -> repository`
- `middlewares/*`: validate, error handler, request logger
- `db/*`: pool + transaction helper
- `config/*`: env config

## Chạy dự án
1. Tạo database, ví dụ `interview_api`
2. Tạo `.env` từ `.env.example`
3. Chạy schema:
   - `psql -d interview_api -f schema.sql`
4. Cài package:
   - `npm install`
5. Chạy server:
   - `npm run dev`

## Biến môi trường
- `PORT`: cổng server (mặc định 3000)
- `DATABASE_URL`: connection string PostgreSQL
- `ALLOWED_ORIGINS`: danh sách origin được phép gọi API, ngăn cách bằng dấu phẩy

## API chính
- `GET /health`: health check
- `GET /docs`: Swagger UI
- `GET /openapi.json`: OpenAPI JSON
- `POST /users`: tạo/upsert user theo email
- `GET /products`: danh sách sản phẩm + filter + pagination
- `POST /orders/checkout`: checkout bằng transaction
- `GET /orders/:id`: order detail với join nhiều bảng

## Test
- `npm test`
- `npm run test:watch`
- `npm run test:coverage`
- `npm run test:ci`

## SQL pattern đang dùng
- CRUD: `SELECT`, `INSERT`, `UPDATE`
- `JOIN` để trả dữ liệu tổng hợp
- `ON CONFLICT` cho upsert
- Transaction: `BEGIN/COMMIT/ROLLBACK`
- `SELECT ... FOR UPDATE` để lock stock khi checkout
