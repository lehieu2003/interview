"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openApiDocument = void 0;
exports.openApiDocument = {
    openapi: "3.0.3",
    info: {
        title: "SQL API Interview Playground",
        version: "1.0.0",
        description: "Example API to learn practical SQL usage in backend systems."
    },
    servers: [
        {
            url: "http://localhost:3000",
            description: "Local server"
        }
    ],
    tags: [
        { name: "System" },
        { name: "Users" },
        { name: "Products" },
        { name: "Orders" }
    ],
    paths: {
        "/health": {
            get: {
                tags: ["System"],
                summary: "Health check",
                responses: {
                    "200": {
                        description: "Service is healthy",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        ok: { type: "boolean", example: true },
                                        service: { type: "string", example: "sql-api-interview-playground" }
                                    },
                                    required: ["ok", "service"]
                                }
                            }
                        }
                    }
                }
            }
        },
        "/users": {
            post: {
                tags: ["Users"],
                summary: "Create or upsert user by email",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/CreateUserRequest" }
                        }
                    }
                },
                responses: {
                    "201": {
                        description: "User created or updated",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/CreateUserResponse" }
                            }
                        }
                    },
                    "422": { $ref: "#/components/responses/ValidationError" }
                }
            }
        },
        "/products": {
            get: {
                tags: ["Products"],
                summary: "List products with pagination and filters",
                parameters: [
                    { name: "page", in: "query", schema: { type: "integer", minimum: 1, default: 1 } },
                    {
                        name: "pageSize",
                        in: "query",
                        schema: { type: "integer", minimum: 1, maximum: 100, default: 20 }
                    },
                    { name: "keyword", in: "query", schema: { type: "string" } },
                    { name: "minPrice", in: "query", schema: { type: "number", minimum: 0 } },
                    { name: "maxPrice", in: "query", schema: { type: "number", minimum: 0 } }
                ],
                responses: {
                    "200": {
                        description: "Paginated product list",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/ListProductsResponse" }
                            }
                        }
                    },
                    "422": { $ref: "#/components/responses/ValidationError" }
                }
            }
        },
        "/orders/checkout": {
            post: {
                tags: ["Orders"],
                summary: "Checkout and create order in a DB transaction",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/CheckoutRequest" }
                        }
                    }
                },
                responses: {
                    "201": {
                        description: "Checkout successful",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/CheckoutResponse" }
                            }
                        }
                    },
                    "404": { $ref: "#/components/responses/NotFoundError" },
                    "409": { $ref: "#/components/responses/ConflictError" },
                    "422": { $ref: "#/components/responses/ValidationError" }
                }
            }
        },
        "/orders/{id}": {
            get: {
                tags: ["Orders"],
                summary: "Get order details",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer", minimum: 1 }
                    }
                ],
                responses: {
                    "200": {
                        description: "Order details",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/GetOrderDetailResponse" }
                            }
                        }
                    },
                    "404": { $ref: "#/components/responses/NotFoundError" },
                    "422": { $ref: "#/components/responses/ValidationError" }
                }
            }
        }
    },
    components: {
        responses: {
            ValidationError: {
                description: "Validation error",
                content: {
                    "application/json": {
                        schema: { $ref: "#/components/schemas/ErrorResponse" },
                        example: { message: "Validation error: Invalid input" }
                    }
                }
            },
            NotFoundError: {
                description: "Resource not found",
                content: {
                    "application/json": {
                        schema: { $ref: "#/components/schemas/ErrorResponse" },
                        example: { message: "Order not found" }
                    }
                }
            },
            ConflictError: {
                description: "Conflict",
                content: {
                    "application/json": {
                        schema: { $ref: "#/components/schemas/ErrorResponse" },
                        example: { message: "Insufficient stock for product 1" }
                    }
                }
            }
        },
        schemas: {
            ErrorResponse: {
                type: "object",
                properties: {
                    message: { type: "string" }
                },
                required: ["message"]
            },
            CreateUserRequest: {
                type: "object",
                properties: {
                    email: { type: "string", format: "email", example: "alice@example.com" },
                    fullName: { type: "string", example: "Alice Nguyen" }
                },
                required: ["email", "fullName"]
            },
            User: {
                type: "object",
                properties: {
                    id: { type: "integer", example: 1 },
                    email: { type: "string", format: "email", example: "alice@example.com" },
                    full_name: { type: "string", example: "Alice Nguyen" },
                    created_at: { type: "string", format: "date-time" }
                },
                required: ["id", "email", "full_name", "created_at"]
            },
            CreateUserResponse: {
                type: "object",
                properties: {
                    data: { $ref: "#/components/schemas/User" }
                },
                required: ["data"]
            },
            Product: {
                type: "object",
                properties: {
                    id: { type: "integer", example: 1 },
                    name: { type: "string", example: "Wireless Mouse" },
                    price: { type: "string", example: "29.90" },
                    stock: { type: "integer", example: 120 },
                    created_at: { type: "string", format: "date-time" }
                },
                required: ["id", "name", "price", "stock", "created_at"]
            },
            ListProductsResponse: {
                type: "object",
                properties: {
                    data: {
                        type: "array",
                        items: { $ref: "#/components/schemas/Product" }
                    },
                    pagination: {
                        type: "object",
                        properties: {
                            page: { type: "integer", example: 1 },
                            pageSize: { type: "integer", example: 20 },
                            total: { type: "integer", example: 4 },
                            totalPages: { type: "integer", example: 1 }
                        },
                        required: ["page", "pageSize", "total", "totalPages"]
                    }
                },
                required: ["data", "pagination"]
            },
            CheckoutRequest: {
                type: "object",
                properties: {
                    userId: { type: "integer", example: 1 },
                    items: {
                        type: "array",
                        minItems: 1,
                        items: {
                            type: "object",
                            properties: {
                                productId: { type: "integer", example: 1 },
                                quantity: { type: "integer", example: 2 }
                            },
                            required: ["productId", "quantity"]
                        }
                    }
                },
                required: ["userId", "items"]
            },
            CheckoutResponse: {
                type: "object",
                properties: {
                    data: {
                        type: "object",
                        properties: {
                            orderId: { type: "integer", example: 12 },
                            totalAmount: { type: "number", example: 149.7 }
                        },
                        required: ["orderId", "totalAmount"]
                    }
                },
                required: ["data"]
            },
            GetOrderDetailResponse: {
                type: "object",
                properties: {
                    data: {
                        type: "object",
                        properties: {
                            id: { type: "integer", example: 12 },
                            status: { type: "string", example: "PAID" },
                            totalAmount: { type: "number", example: 149.7 },
                            createdAt: { type: "string", format: "date-time" },
                            user: {
                                type: "object",
                                properties: {
                                    id: { type: "integer", example: 1 },
                                    email: { type: "string", format: "email", example: "alice@example.com" },
                                    fullName: { type: "string", example: "Alice Nguyen" }
                                },
                                required: ["id", "email", "fullName"]
                            },
                            items: {
                                type: "array",
                                items: {
                                    type: "object",
                                    properties: {
                                        orderItemId: { type: "integer", example: 101 },
                                        productId: { type: "integer", example: 2 },
                                        productName: { type: "string", example: "Wireless Mouse" },
                                        quantity: { type: "integer", example: 2 },
                                        unitPrice: { type: "number", example: 29.9 },
                                        lineTotal: { type: "number", example: 59.8 }
                                    },
                                    required: [
                                        "orderItemId",
                                        "productId",
                                        "productName",
                                        "quantity",
                                        "unitPrice",
                                        "lineTotal"
                                    ]
                                }
                            }
                        },
                        required: ["id", "status", "totalAmount", "createdAt", "user", "items"]
                    }
                },
                required: ["data"]
            }
        }
    }
};
