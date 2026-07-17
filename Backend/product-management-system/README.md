# Product Management System

## Authentication
- Login endpoint: POST /api/auth/login
- Default accounts:
  - admin / admin123
  - user / user123

## Security
- JWT-based authentication
- Role-based access control
- ADMIN can create/update/delete products
- USER can read/search products and view categories/suppliers

## Docker
Run:
```bash
docker compose up --build
```

The backend will be available at http://localhost:8082 and PostgreSQL at localhost:5433.
