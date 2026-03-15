import request from "supertest";
import { AppError } from "../../types/errors";

jest.mock("../../modules/users/user.service", () => ({
  createUserService: jest.fn()
}));

jest.mock("../../modules/products/product.service", () => ({
  listProductsService: jest.fn()
}));

jest.mock("../../modules/orders/order.service", () => ({
  checkoutService: jest.fn(),
  getOrderDetailService: jest.fn()
}));

import { createApp } from "../../app";
import { checkoutService, getOrderDetailService } from "../../modules/orders/order.service";
import { listProductsService } from "../../modules/products/product.service";
import { createUserService } from "../../modules/users/user.service";

const mockedCreateUserService = createUserService as jest.MockedFunction<typeof createUserService>;
const mockedListProductsService = listProductsService as jest.MockedFunction<
  typeof listProductsService
>;
const mockedCheckoutService = checkoutService as jest.MockedFunction<typeof checkoutService>;
const mockedGetOrderDetailService = getOrderDetailService as jest.MockedFunction<
  typeof getOrderDetailService
>;

describe("API integration", () => {
  const app = createApp();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("GET /health should return service status", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      ok: true,
      service: "sql-api-interview-playground"
    });
  });

  it("GET /openapi.json should return OpenAPI document", async () => {
    const response = await request(app).get("/openapi.json");

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("openapi", "3.0.3");
    expect(response.body).toHaveProperty("paths");
  });

  it("POST /users should create user on valid payload", async () => {
    mockedCreateUserService.mockResolvedValueOnce({
      id: 1,
      email: "alice@example.com",
      full_name: "Alice Nguyen",
      created_at: "2026-03-15T00:00:00.000Z"
    });

    const response = await request(app).post("/users").send({
      email: "alice@example.com",
      fullName: "Alice Nguyen"
    });

    expect(response.status).toBe(201);
    expect(mockedCreateUserService).toHaveBeenCalledWith({
      email: "alice@example.com",
      fullName: "Alice Nguyen"
    });
    expect(response.body.data.email).toBe("alice@example.com");
  });

  it("POST /users should reject invalid email", async () => {
    const response = await request(app).post("/users").send({
      email: "bad-email",
      fullName: "Alice Nguyen"
    });

    expect(response.status).toBe(422);
    expect(response.body.message).toContain("Validation error");
    expect(mockedCreateUserService).not.toHaveBeenCalled();
  });

  it("GET /products should return paginated products", async () => {
    mockedListProductsService.mockResolvedValueOnce({
      data: [{ id: 1, name: "Wireless Mouse", price: "29.90", stock: 120 }],
      pagination: { page: 1, pageSize: 10, total: 1, totalPages: 1 }
    });

    const response = await request(app)
      .get("/products")
      .query({ page: "1", pageSize: "10", keyword: "mouse" });

    expect(response.status).toBe(200);
    expect(mockedListProductsService).toHaveBeenCalledWith({
      page: 1,
      pageSize: 10,
      keyword: "mouse"
    });
    expect(response.body.pagination.total).toBe(1);
  });

  it("POST /orders/checkout should create order", async () => {
    mockedCheckoutService.mockResolvedValueOnce({
      orderId: 12,
      totalAmount: 149.7
    });

    const response = await request(app)
      .post("/orders/checkout")
      .send({
        userId: 1,
        items: [
          { productId: 1, quantity: 1 },
          { productId: 2, quantity: 2 }
        ]
      });

    expect(response.status).toBe(201);
    expect(mockedCheckoutService).toHaveBeenCalledWith({
      userId: 1,
      items: [
        { productId: 1, quantity: 1 },
        { productId: 2, quantity: 2 }
      ]
    });
    expect(response.body.data.orderId).toBe(12);
  });

  it("POST /orders/checkout should return 409 when stock is insufficient", async () => {
    mockedCheckoutService.mockRejectedValueOnce(new AppError("Insufficient stock for product 1", 409));

    const response = await request(app)
      .post("/orders/checkout")
      .send({
        userId: 1,
        items: [{ productId: 1, quantity: 999 }]
      });

    expect(response.status).toBe(409);
    expect(response.body.message).toBe("Insufficient stock for product 1");
  });

  it("GET /orders/:id should return order detail", async () => {
    mockedGetOrderDetailService.mockResolvedValueOnce({
      id: 12,
      status: "PAID",
      totalAmount: 149.7,
      createdAt: "2026-03-15T00:00:00.000Z",
      user: {
        id: 1,
        email: "alice@example.com",
        fullName: "Alice Nguyen"
      },
      items: [
        {
          orderItemId: 10,
          productId: 1,
          productName: "Mechanical Keyboard",
          quantity: 1,
          unitPrice: 89.9,
          lineTotal: 89.9
        }
      ]
    });

    const response = await request(app).get("/orders/12");

    expect(response.status).toBe(200);
    expect(mockedGetOrderDetailService).toHaveBeenCalledWith(12);
    expect(response.body.data.status).toBe("PAID");
  });

  it("GET /orders/:id should reject invalid id", async () => {
    const response = await request(app).get("/orders/not-a-number");

    expect(response.status).toBe(422);
    expect(response.body.message).toContain("Validation error");
    expect(mockedGetOrderDetailService).not.toHaveBeenCalled();
  });
});
