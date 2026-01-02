# Relatos de Papel - Online Bookstore

## Project Overview

Relatos de Papel is a comprehensive online bookstore platform built with a modern full-stack architecture. The application provides a seamless shopping experience for book enthusiasts, featuring both physical and digital products, advanced search capabilities, user reviews, and a robust admin panel for management.

## Features

### Core Features
- **User Management**
  - User registration and authentication
  - Password recovery system
  - Profile management

- **Product Management**
  - Support for physical and digital books
  - Advanced search and filtering
  - Stock control for physical products
  - Category-based organization

- **Shopping Experience**
  - Shopping cart functionality
  - Coupon and discount system
  - Secure payment integration (Stripe/PayPal sandbox)
  - Order history and tracking
  - Order cancellation

- **User Engagement**
  - Product reviews and ratings
  - Favorites/wishlist functionality
  - Customer support system

- **Administration**
  - Role-based access control (User/Admin)
  - CRUD operations for products, users, orders
  - Stock and inventory management
  - Order and incident management

## Technology Stack

### Backend
- **Framework**: Spring Boot 3.2.0
- **Language**: Java 17
- **Database**: MySQL
- **Security**: JWT Authentication, Spring Security
- **Build Tool**: Gradle
- **Testing**: JUnit 5, Mockito

### Frontend
- **Framework**: React 18
- **UI Library**: Material-UI (MUI)
- **Routing**: React Router DOM
- **Forms**: React Hook Form
- **Build Tool**: Vite
- **Testing**: Jest, React Testing Library

### External Services
- **Payments**: Stripe, PayPal (sandbox mode)
- **Email**: SMTP for password recovery
- **Shipping**: Integration with shipping providers

## Setup Instructions

### Prerequisites
- Java 17 or higher
- Node.js 16 or higher
- MySQL 8.0 or higher
- Git

### Database Setup
1. Install MySQL and create a database named `relatos_papel`:
   ```sql
   CREATE DATABASE relatos_papel;
   ```

2. Update the database connection settings in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/relatos_papel
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Build the project:
   ```bash
   ./gradlew build
   ```

3. Run the application:
   ```bash
   ./gradlew bootRun
   ```

The backend will start on `http://localhost:8080`

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will start on `http://localhost:5173`

### Running Tests

#### Backend Tests
```bash
cd backend
./gradlew test
```

#### Frontend Tests
```bash
cd frontend
npm test
```

## API Documentation Summary

The API follows RESTful conventions with the base URL `/api/v1`.

### Authentication Endpoints
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/forgot-password` - Password recovery
- `POST /api/v1/auth/reset-password` - Password reset

### Product Endpoints
- `GET /api/v1/products` - List products with pagination and filters
- `GET /api/v1/products/{id}` - Get product details
- `POST /api/v1/products` - Create product (Admin)
- `PUT /api/v1/products/{id}` - Update product (Admin)
- `DELETE /api/v1/products/{id}` - Delete product (Admin)

### User Endpoints
- `GET /api/v1/users/profile` - Get user profile
- `PUT /api/v1/users/profile` - Update user profile

### Order Endpoints
- `GET /api/v1/orders` - List user orders
- `POST /api/v1/orders` - Create new order
- `GET /api/v1/orders/{id}` - Get order details
- `PUT /api/v1/orders/{id}/cancel` - Cancel order

### Cart Endpoints
- `GET /api/v1/cart` - Get cart items
- `POST /api/v1/cart` - Add item to cart
- `PUT /api/v1/cart/{id}` - Update cart item
- `DELETE /api/v1/cart/{id}` - Remove cart item

### Admin Endpoints (Require ROLE_ADMIN)
- `GET /api/v1/admin/users` - List all users
- `GET /api/v1/admin/orders` - List all orders
- `GET /api/v1/admin/products` - List all products
- `POST /api/v1/admin/coupons` - Create coupon

## Deployment Notes

### Production Considerations
1. **Database**: Use a production MySQL instance with proper backups
2. **Security**:
   - Configure HTTPS with SSL certificates
   - Use environment variables for sensitive data
   - Implement rate limiting
   - Regular security audits

3. **Performance**:
   - Implement caching (Redis)
   - Database indexing
   - CDN for static assets
   - Load balancing

4. **Monitoring**:
   - Application logging
   - Error tracking
   - Performance monitoring

### Environment Variables
Create `.env` files for both backend and frontend with appropriate values:

**Backend (.env)**
```
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_key
PAYPAL_CLIENT_ID=your_paypal_id
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USERNAME=your_email
EMAIL_PASSWORD=your_password
```

**Frontend (.env)**
```
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

### Docker Deployment (Optional)
The application can be containerized using Docker:

1. Build backend image:
   ```bash
   cd backend
   docker build -t relatos-backend .
   ```

2. Build frontend image:
   ```bash
   cd frontend
   docker build -t relatos-frontend .
   ```

3. Run with Docker Compose (create docker-compose.yml)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

This project is licensed under the MIT License.