# REST API v1 Specifications for "Relatos de Papel"

Base URL: `/api/v1`

Authentication: JWT Bearer token in `Authorization` header for protected endpoints.

## Authentication Endpoints

### POST /auth/register
- **Description**: Register a new user
- **Request Body**:
  ```json
  {
    "email": "string",
    "password": "string",
    "firstName": "string",
    "lastName": "string"
  }
  ```
- **Response**: 201 Created, user data
- **Auth**: None

### POST /auth/login
- **Description**: User login
- **Request Body**:
  ```json
  {
    "email": "string",
    "password": "string"
  }
  ```
- **Response**: 200 OK, { token: "jwt", user: {...} }
- **Auth**: None

### POST /auth/forgot-password
- **Description**: Request password reset
- **Request Body**: { "email": "string" }
- **Response**: 200 OK
- **Auth**: None

### POST /auth/reset-password
- **Description**: Reset password with token
- **Request Body**: { "token": "string", "newPassword": "string" }
- **Response**: 200 OK
- **Auth**: None

## User Endpoints

### GET /users/profile
- **Description**: Get user profile
- **Response**: 200 OK, user data
- **Auth**: Required, ROLE_USER

### PUT /users/profile
- **Description**: Update user profile
- **Request Body**: user fields
- **Response**: 200 OK
- **Auth**: Required, ROLE_USER

### GET /users/favorites
- **Description**: Get user favorites
- **Response**: 200 OK, list of products
- **Auth**: Required, ROLE_USER

### POST /users/favorites/{productId}
- **Description**: Add to favorites
- **Response**: 201 Created
- **Auth**: Required, ROLE_USER

### DELETE /users/favorites/{productId}
- **Description**: Remove from favorites
- **Response**: 204 No Content
- **Auth**: Required, ROLE_USER

## Product Endpoints

### GET /products
- **Description**: List products with pagination
- **Query Params**: page, limit, category, search
- **Response**: 200 OK, { products: [...], total: int }
- **Auth**: None

### GET /products/{id}
- **Description**: Get product details
- **Response**: 200 OK, product data
- **Auth**: None

### GET /products/search
- **Description**: Advanced search
- **Query Params**: query, author, category, price_min, price_max
- **Response**: 200 OK, products list
- **Auth**: None

### GET /products/{id}/reviews
- **Description**: Get product reviews
- **Response**: 200 OK, reviews list
- **Auth**: None

### POST /products/{id}/reviews
- **Description**: Add review
- **Request Body**: { rating: int, comment: string }
- **Response**: 201 Created
- **Auth**: Required, ROLE_USER

## Cart Endpoints

### GET /cart
- **Description**: Get cart items
- **Response**: 200 OK, cart items
- **Auth**: Required, ROLE_USER

### POST /cart
- **Description**: Add item to cart
- **Request Body**: { productId: int, quantity: int }
- **Response**: 201 Created
- **Auth**: Required, ROLE_USER

### PUT /cart/{itemId}
- **Description**: Update cart item quantity
- **Request Body**: { quantity: int }
- **Response**: 200 OK
- **Auth**: Required, ROLE_USER

### DELETE /cart/{itemId}
- **Description**: Remove from cart
- **Response**: 204 No Content
- **Auth**: Required, ROLE_USER

### POST /cart/apply-coupon
- **Description**: Apply coupon
- **Request Body**: { code: string }
- **Response**: 200 OK, updated total
- **Auth**: Required, ROLE_USER

## Order Endpoints

### POST /orders
- **Description**: Create order from cart
- **Request Body**: { paymentMethod: "STRIPE"|"PAYPAL" }
- **Response**: 201 Created, order data
- **Auth**: Required, ROLE_USER

### GET /orders
- **Description**: Get user order history
- **Response**: 200 OK, orders list
- **Auth**: Required, ROLE_USER

### GET /orders/{id}
- **Description**: Get order details
- **Response**: 200 OK, order data
- **Auth**: Required, ROLE_USER

### PUT /orders/{id}/cancel
- **Description**: Cancel order
- **Response**: 200 OK
- **Auth**: Required, ROLE_USER

### GET /orders/{id}/tracking
- **Description**: Get shipping tracking
- **Response**: 200 OK, tracking info
- **Auth**: Required, ROLE_USER

### GET /orders/{id}/download/{itemId}
- **Description**: Download digital product
- **Response**: 200 OK, file or link
- **Auth**: Required, ROLE_USER

## Support Endpoints

### POST /support/tickets
- **Description**: Create support ticket
- **Request Body**: { subject: string, message: string }
- **Response**: 201 Created
- **Auth**: Required, ROLE_USER

### GET /support/tickets
- **Description**: Get user tickets
- **Response**: 200 OK, tickets list
- **Auth**: Required, ROLE_USER

## Admin Endpoints

### GET /admin/users
- **Description**: List users
- **Auth**: Required, ROLE_ADMIN

### CRUD for products, orders, coupons, etc.
- **GET/POST/PUT/DELETE /admin/products**
- **GET/POST/PUT/DELETE /admin/orders**
- **GET/POST/PUT/DELETE /admin/coupons**
- **Etc.**
- **Auth**: Required, ROLE_ADMIN

## Payment Webhooks
- **POST /webhooks/stripe**
- **POST /webhooks/paypal**
- Handled by services, not exposed in API docs.