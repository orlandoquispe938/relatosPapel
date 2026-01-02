# System Architecture for "Relatos de Papel"

## Layered Architecture

The application follows a clean layered architecture to ensure separation of concerns, maintainability, and testability.

### 1. Presentation Layer (Controllers)
- **Purpose**: Handle incoming HTTP requests, validate inputs, and return responses.
- **Components**:
  - UserController: Registration, login, profile management
  - ProductController: Product listing, search, details
  - OrderController: Cart, checkout, order management
  - AdminController: CRUD operations for admin
- **Responsibilities**:
  - Input validation
  - Authentication/Authorization checks
  - Response formatting (JSON)
  - Error handling

### 2. Business Logic Layer (Services)
- **Purpose**: Implement business rules and orchestrate operations.
- **Components**:
  - UserService: User management, password recovery
  - ProductService: Product operations, stock control
  - OrderService: Order processing, payments, shipping
  - CartService: Cart management, coupons
  - ReviewService: Reviews and ratings
  - SupportService: Ticket management
- **Responsibilities**:
  - Business rule validation
  - Transaction management
  - Integration with external services (payments, shipping)
  - Email notifications

### 3. Data Access Layer (Repositories)
- **Purpose**: Abstract database operations.
- **Components**:
  - UserRepository: User CRUD
  - ProductRepository: Product CRUD
  - OrderRepository: Order and items CRUD
  - CartRepository: Cart items CRUD
  - Etc. for each entity
- **Responsibilities**:
  - Database queries
  - Data mapping (Entity to DTO)
  - Connection management

## Security
- **JWT Authentication**: Tokens issued on login, validated on protected endpoints.
- **RBAC**: Roles ROLE_USER and ROLE_ADMIN. Middleware checks roles for admin endpoints.
- **Password Security**: Bcrypt hashing, secure recovery via email.

## Component Diagram

```mermaid
graph TB
    Client[Web/Mobile Client] --> API[REST API v1]

    API --> AuthM[Authentication Middleware]
    API --> RBACM[RBAC Middleware]

    AuthM --> Controllers[Controllers Layer]
    RBACM --> Controllers

    Controllers --> Services[Services Layer]

    Services --> Repositories[Repositories Layer]

    Repositories --> DB[(MySQL: relatos_papel)]

    Services --> Stripe[Stripe Payment Gateway]
    Services --> PayPal[PayPal Payment Gateway]
    Services --> Email[Email Service for Recovery/Support]
    Services --> Shipping[Shipping Provider API]

    Admin[Admin Dashboard] --> API