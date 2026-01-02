# Security Design for "Relatos de Papel"

## Authentication: JWT (JSON Web Tokens)

- **Token Generation**: On successful login, generate JWT containing user ID, role, and expiration time.
- **Token Storage**: Client stores token (localStorage/sessionStorage), sends in `Authorization: Bearer <token>` header.
- **Token Verification**: Middleware verifies token signature and expiration on protected endpoints.
- **Refresh Tokens**: Optional, for long sessions; not implemented in v1.

## Authorization: Role-Based Access Control (RBAC)

- **Roles**: ROLE_USER (default for registered users), ROLE_ADMIN (for administrators).
- **Middleware**: Checks user role against required roles for endpoint.
- **Implementation**: Annotation or decorator on controllers/routes to specify required roles.

## Password Security

- **Hashing**: Use bcrypt with salt rounds (e.g., 12) for password storage.
- **Validation**: Enforce strong passwords (min length, complexity).
- **Recovery**: 
  - User requests reset with email.
  - Generate secure reset token (UUID), store in DB with expiry.
  - Send email with reset link.
  - Verify token on reset, update password, invalidate token.

## Additional Security Measures

- **Input Validation**: Sanitize and validate all inputs using libraries like Joi or class-validator.
- **HTTPS**: Enforce SSL/TLS for all communications.
- **Rate Limiting**: Implement on auth endpoints to prevent brute force.
- **CORS**: Configure for allowed origins.
- **Logging**: Log security events (failed logins, admin actions).
- **Data Encryption**: Encrypt sensitive data at rest if needed.

## Payment Security

- **Stripe/PayPal**: Use SDKs, handle webhooks securely (verify signatures).
- **PCI Compliance**: Avoid storing card details; use tokenization.