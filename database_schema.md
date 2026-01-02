# Database Schema for "Relatos de Papel"

## MySQL Schema: relatos_papel

### Tables

#### users
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- email (VARCHAR(255), UNIQUE, NOT NULL)
- password_hash (VARCHAR(255), NOT NULL)
- first_name (VARCHAR(100))
- last_name (VARCHAR(100))
- role (ENUM('USER', 'ADMIN'), DEFAULT 'USER')
- created_at (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP)
- updated_at (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)

#### categories
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- name (VARCHAR(100), UNIQUE, NOT NULL)
- description (TEXT)
- created_at (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP)

#### products
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- title (VARCHAR(255), NOT NULL)
- author (VARCHAR(255))
- description (TEXT)
- price (DECIMAL(10,2), NOT NULL)
- type (ENUM('PHYSICAL', 'DIGITAL'), NOT NULL)
- stock (INT, DEFAULT 0) -- for physical products
- digital_file_path (VARCHAR(500)) -- for digital products
- category_id (INT, FOREIGN KEY REFERENCES categories(id))
- created_at (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP)
- updated_at (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)

#### orders
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- user_id (INT, FOREIGN KEY REFERENCES users(id))
- total_amount (DECIMAL(10,2), NOT NULL)
- status (ENUM('PENDING', 'PAID', 'SHIPPED', 'DELIVERED', 'CANCELLED'), DEFAULT 'PENDING')
- created_at (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP)
- updated_at (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)

#### order_items
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- order_id (INT, FOREIGN KEY REFERENCES orders(id))
- product_id (INT, FOREIGN KEY REFERENCES products(id))
- quantity (INT, NOT NULL)
- unit_price (DECIMAL(10,2), NOT NULL)

#### cart_items
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- user_id (INT, FOREIGN KEY REFERENCES users(id))
- product_id (INT, FOREIGN KEY REFERENCES products(id))
- quantity (INT, NOT NULL)
- added_at (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP)

#### coupons
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- code (VARCHAR(50), UNIQUE, NOT NULL)
- discount_type (ENUM('PERCENT', 'FIXED'), NOT NULL)
- discount_value (DECIMAL(10,2), NOT NULL)
- expiry_date (DATE)
- usage_limit (INT)
- used_count (INT, DEFAULT 0)

#### order_coupons
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- order_id (INT, FOREIGN KEY REFERENCES orders(id))
- coupon_id (INT, FOREIGN KEY REFERENCES coupons(id))

#### reviews
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- user_id (INT, FOREIGN KEY REFERENCES users(id))
- product_id (INT, FOREIGN KEY REFERENCES products(id))
- rating (TINYINT, NOT NULL, CHECK (rating BETWEEN 1 AND 5))
- comment (TEXT)
- created_at (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP)

#### favorites
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- user_id (INT, FOREIGN KEY REFERENCES users(id))
- product_id (INT, FOREIGN KEY REFERENCES products(id))
- added_at (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP)

#### payments
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- order_id (INT, FOREIGN KEY REFERENCES orders(id))
- payment_method (ENUM('STRIPE', 'PAYPAL'), NOT NULL)
- amount (DECIMAL(10,2), NOT NULL)
- status (ENUM('PENDING', 'SUCCESS', 'FAILED'), DEFAULT 'PENDING')
- transaction_id (VARCHAR(255))
- created_at (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP)

#### shipping
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- order_id (INT, FOREIGN KEY REFERENCES orders(id))
- tracking_number (VARCHAR(255))
- carrier (VARCHAR(100))
- status (ENUM('PREPARING', 'SHIPPED', 'DELIVERED'), DEFAULT 'PREPARING')
- shipped_at (TIMESTAMP)
- delivered_at (TIMESTAMP)

#### digital_deliveries
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- order_item_id (INT, FOREIGN KEY REFERENCES order_items(id))
- download_link (VARCHAR(500), NOT NULL)
- expires_at (TIMESTAMP)
- downloaded_at (TIMESTAMP)

#### support_tickets
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- user_id (INT, FOREIGN KEY REFERENCES users(id))
- subject (VARCHAR(255), NOT NULL)
- message (TEXT, NOT NULL)
- status (ENUM('OPEN', 'CLOSED'), DEFAULT 'OPEN')
- created_at (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP)
- updated_at (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)

## ER Diagram

```mermaid
erDiagram
    users ||--o{ orders : places
    users ||--o{ cart_items : has
    users ||--o{ reviews : writes
    users ||--o{ favorites : adds
    users ||--o{ support_tickets : creates

    categories ||--o{ products : contains

    products ||--o{ order_items : included_in
    products ||--o{ cart_items : added_to
    products ||--o{ reviews : reviewed_on
    products ||--o{ favorites : favorited

    orders ||--|{ order_items : contains
    orders ||--o{ order_coupons : uses
    orders ||--o{ payments : paid_by
    orders ||--o{ shipping : shipped_via

    order_items ||--o{ digital_deliveries : delivers

    coupons ||--o{ order_coupons : applied_to