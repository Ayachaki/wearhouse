-- Insert Categories (using INSERT IGNORE to avoid duplicates)
INSERT IGNORE INTO categories (id, name, type) VALUES
(1, 'T-Shirts', 'MEN'),
(2, 'Jeans', 'MEN'),
(3, 'Shirts', 'MEN'),
(4, 'Jackets', 'MEN'),
(5, 'Shoes', 'MEN'),
(6, 'Accessories', 'MEN'),
(7, 'Dresses', 'WOMEN'),
(8, 'Tops', 'WOMEN'),
(9, 'Pants', 'WOMEN'),
(10, 'Skirts', 'WOMEN'),
(11, 'Shoes', 'WOMEN'),
(12, 'Bags', 'WOMEN');

-- Insert Users (password is 'password123' encrypted with BCrypt)
INSERT IGNORE INTO users (username, password, email, full_name, role, created_at) VALUES
('admin', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iwK8pJ5a', 'admin@wearhouse.com', 'Admin User', 'ADMIN', NOW()),
('john_doe', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iwK8pJ5a', 'john@example.com', 'John Doe', 'USER', NOW()),
('jane_smith', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iwK8pJ5a', 'jane@example.com', 'Jane Smith', 'USER', NOW()),
('mike_wilson', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iwK8pJ5a', 'mike@example.com', 'Mike Wilson', 'USER', NOW());

-- Insert Men's Products
INSERT IGNORE INTO products (name, description, price, image_url, type, category_id, stock) VALUES
-- Men's T-Shirts
('Classic White T-Shirt', 'Comfortable cotton t-shirt perfect for everyday wear', 29.99, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500', 'MEN', 1, 50),
('Black Premium T-Shirt', 'Premium quality black t-shirt with modern fit', 34.99, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', 'MEN', 1, 45),
('Navy Blue T-Shirt', 'Soft cotton navy blue t-shirt', 29.99, 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500', 'MEN', 1, 40),
('Gray V-Neck T-Shirt', 'Comfortable v-neck t-shirt in gray', 27.99, 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500', 'MEN', 1, 35),

-- Men's Jeans
('Classic Blue Jeans', 'Classic fit blue denim jeans', 79.99, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500', 'MEN', 2, 30),
('Slim Fit Black Jeans', 'Modern slim fit black jeans', 89.99, 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500', 'MEN', 2, 25),
('Distressed Blue Jeans', 'Stylish distressed blue jeans', 95.99, 'https://images.unsplash.com/photo-1582418702059-97ebaf8e0c0a?w=500', 'MEN', 2, 20),
('Straight Fit Jeans', 'Comfortable straight fit jeans', 74.99, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500', 'MEN', 2, 28),

-- Men's Shirts
('White Dress Shirt', 'Formal white dress shirt', 59.99, 'https://images.unsplash.com/photo-1594938291221-94f313c0f1a1?w=500', 'MEN', 3, 22),
('Blue Casual Shirt', 'Comfortable blue casual shirt', 49.99, 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500', 'MEN', 3, 30),
('Plaid Flannel Shirt', 'Warm plaid flannel shirt', 54.99, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500', 'MEN', 3, 18),
('Striped Button Shirt', 'Classic striped button-down shirt', 52.99, 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500', 'MEN', 3, 25),

-- Men's Jackets
('Leather Jacket', 'Genuine leather jacket', 199.99, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500', 'MEN', 4, 15),
('Denim Jacket', 'Classic blue denim jacket', 89.99, 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500', 'MEN', 4, 20),
('Bomber Jacket', 'Stylish bomber jacket', 119.99, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500', 'MEN', 4, 18),
('Winter Parka', 'Warm winter parka jacket', 149.99, 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500', 'MEN', 4, 12),

-- Men's Shoes
('Classic Sneakers', 'Comfortable white sneakers', 79.99, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', 'MEN', 5, 40),
('Leather Dress Shoes', 'Formal black leather shoes', 129.99, 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500', 'MEN', 5, 25),
('Running Shoes', 'High-performance running shoes', 99.99, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', 'MEN', 5, 35),
('Casual Loafers', 'Comfortable brown loafers', 89.99, 'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=500', 'MEN', 5, 30);

-- Insert Women's Products
INSERT IGNORE INTO products (name, description, price, image_url, type, category_id, stock) VALUES
-- Women's Dresses
('Floral Summer Dress', 'Beautiful floral print summer dress', 69.99, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500', 'WOMEN', 7, 25),
('Little Black Dress', 'Classic elegant black dress', 89.99, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500', 'WOMEN', 7, 20),
('Maxi Evening Dress', 'Elegant maxi dress for evening', 119.99, 'https://images.unsplash.com/photo-1566479179817-4c0c8c8b0b5a?w=500', 'WOMEN', 7, 15),
('Casual Midi Dress', 'Comfortable casual midi dress', 59.99, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500', 'WOMEN', 7, 30),

-- Women's Tops
('White Blouse', 'Elegant white blouse', 49.99, 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500', 'WOMEN', 8, 35),
('Striped T-Shirt', 'Classic striped t-shirt', 34.99, 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=500', 'WOMEN', 8, 40),
('Silk Blouse', 'Luxurious silk blouse', 79.99, 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500', 'WOMEN', 8, 20),
('Crop Top', 'Trendy crop top', 29.99, 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=500', 'WOMEN', 8, 28),

-- Women's Pants
('High-Waisted Jeans', 'Stylish high-waisted jeans', 79.99, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500', 'WOMEN', 9, 30),
('Wide Leg Pants', 'Comfortable wide leg pants', 69.99, 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=500', 'WOMEN', 9, 25),
('Skinny Jeans', 'Classic skinny fit jeans', 74.99, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500', 'WOMEN', 9, 32),
('Palazzo Pants', 'Elegant palazzo pants', 64.99, 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=500', 'WOMEN', 9, 22),

-- Women's Skirts
('A-Line Skirt', 'Classic A-line skirt', 54.99, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500', 'WOMEN', 10, 20),
('Pencil Skirt', 'Professional pencil skirt', 59.99, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500', 'WOMEN', 10, 18),
('Pleated Skirt', 'Stylish pleated skirt', 49.99, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500', 'WOMEN', 10, 24),
('Maxi Skirt', 'Flowing maxi skirt', 64.99, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500', 'WOMEN', 10, 16),

-- Women's Shoes
('High Heels', 'Elegant black high heels', 89.99, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500', 'WOMEN', 11, 30),
('Ankle Boots', 'Stylish ankle boots', 99.99, 'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=500', 'WOMEN', 11, 25),
('Sneakers', 'Comfortable white sneakers', 69.99, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', 'WOMEN', 11, 40),
('Sandals', 'Summer sandals', 49.99, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500', 'WOMEN', 11, 35),

-- Women's Bags
('Leather Handbag', 'Elegant leather handbag', 129.99, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', 'WOMEN', 12, 20),
('Crossbody Bag', 'Stylish crossbody bag', 79.99, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', 'WOMEN', 12, 30),
('Tote Bag', 'Spacious tote bag', 59.99, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', 'WOMEN', 12, 25),
('Clutch Bag', 'Evening clutch bag', 49.99, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', 'WOMEN', 12, 28);
