# SQL API Interview Playground

Mini backend theo style clean architecture để học SQL trong bối cảnh API thực tế.

## Stack

- Node.js + TypeScript
- Express
- PostgreSQL (`pg`)
- Zod (validation)

## Cấu trúc

```txt
src/
  config/
  db/
  middlewares/
  modules/
    users/
    products/
    orders/
  types/
  utils/
```

## Setup

1. Tạo DB PostgreSQL, ví dụ: `interview_api`
2. Copy env:
   - `cp .env.example .env` (Windows có thể tự tạo file `.env`)
3. Chạy schema:
   - `psql -d interview_api -f schema.sql`
4. Cài dependency:
   - `npm install`
5. Chạy dev:
   - `npm run dev`

## Testing

- `npm test`: chạy toàn bộ test
- `npm run test:watch`: watch mode
- `npm run test:coverage`: xuất báo cáo coverage
- `npm run test:ci`: mode CI (coverage + worker giới hạn)

## Endpoints

### `GET /health`
Health check.

### `GET /docs`
Swagger UI.

### `GET /openapi.json`
Raw OpenAPI spec for Postman/Insomnia import.

### `POST /users`
Tạo user (upsert theo email).

```json
{
  "email": "alice@example.com",
  "fullName": "Alice Nguyen"
}
```

SQL chính:
- `INSERT ... ON CONFLICT ... RETURNING`

### `GET /products?page=1&pageSize=20&keyword=mouse&minPrice=10&maxPrice=100`
Danh sách sản phẩm có filter + pagination.

SQL chính:
- `SELECT ... WHERE ... ORDER BY ... LIMIT/OFFSET`
- `COUNT(*)` cho metadata phân trang

### `POST /orders/checkout`
Checkout theo transaction.

```json
{
  "userId": 1,
  "items": [
    { "productId": 1, "quantity": 1 },
    { "productId": 2, "quantity": 2 }
  ]
}
```

SQL chính:
- `BEGIN/COMMIT/ROLLBACK`
- `SELECT ... FOR UPDATE` lock stock
- `UPDATE products SET stock = stock - ?`
- `INSERT orders`
- `INSERT order_items`
- `INSERT payments`

### `GET /orders/:id`
Lấy order detail bằng `JOIN`.

SQL chính:
- `JOIN orders/users/order_items/products`

## Mapping SQL theo ngữ cảnh API

- `SELECT`: đọc tài nguyên (`GET /products`, `GET /orders/:id`)
- `INSERT`: tạo tài nguyên (`POST /users`, tạo order/payment)
- `UPDATE`: cập nhật trạng thái/tồn kho (`checkout`)
- `DELETE`: chưa bật endpoint, nhưng áp dụng cho xóa cart item/post
- `JOIN`: gom dữ liệu liên quan để trả response nested
- `GROUP BY`: thường dùng cho dashboard/admin analytics
- `Window function`: top N, rolling metrics, latest per group

## Gợi ý mở rộng để luyện interview

- Thêm endpoint `GET /admin/revenue-by-day` dùng `GROUP BY DATE(created_at)`
- Thêm endpoint `GET /products/top-by-category` dùng `ROW_NUMBER() OVER (...)`
- Thêm soft delete (`deleted_at`) và query filter
- Thêm idempotency key cho payment webhook
