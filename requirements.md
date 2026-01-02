# Functional Requirements for "Relatos de Papel" Online Bookstore

## Core Features
- **User Management**
  - User registration
  - User login
  - Password recovery

- **Product Management**
  - Support for physical and digital products
  - Advanced search functionality
  - Stock control for physical products

- **Shopping Features**
  - Shopping cart
  - Coupons/discounts
  - Payments integration (Stripe/PayPal sandbox)
  - Order history
  - Order cancellation

- **Delivery and Tracking**
  - Shipping tracking for physical products
  - Digital delivery for digital products

- **User Engagement**
  - Product reviews
  - Favorites/wishlist
  - Support system

- **Administration**
  - Admin CRUD operations for products, users, orders, etc.
  - Role-based access control (RBAC) with ROLE_USER and ROLE_ADMIN

## Technical Requirements
- Database: MySQL with schema "relatos_papel"
- API: REST API v1
- Architecture: Layered (Controllers, Services, Repositories)
- Security: JWT authentication, RBAC
- Payments: Stripe and PayPal sandbox environments