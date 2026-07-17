CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL
);

INSERT INTO users (username, password, role)
VALUES ('admin', '$2a$10$3zJ/2Z0YtH4cG5c0k7LqD.RtB9fE8p0kM1V8Ww2xq9kT1R0k2A4q', 'ADMIN')
ON CONFLICT (username) DO NOTHING;

INSERT INTO users (username, password, role)
VALUES ('user', '$2a$10$L3X1v1v3Y7W2yr8Gf2OJqeX5A0pPq6A2QZ8dA2xlG2lY2Nf0bP2a', 'USER')
ON CONFLICT (username) DO NOTHING;
