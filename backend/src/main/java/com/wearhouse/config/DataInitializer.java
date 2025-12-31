package com.wearhouse.config;

import com.wearhouse.entity.Category;
import com.wearhouse.entity.Product;
import com.wearhouse.entity.User;
import com.wearhouse.repository.CategoryRepository;
import com.wearhouse.repository.ProductRepository;
import com.wearhouse.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Clean up and ensure all categories exist with correct names
        cleanupAndInitializeCategories();
        
        // Check if we need to initialize products
        if (productRepository.count() == 0) {
            initializeProducts();
        }
        
        // Always check and update users to ensure passwords are correct
        initializeUsers();
    }
    
    private void cleanupAndInitializeCategories() {
        // Find and rename old "Shoes" categories if they exist
        List<Category> shoesCategories = categoryRepository.findAll().stream()
            .filter(c -> c.getName().equals("Shoes"))
            .toList();
        
        if (!shoesCategories.isEmpty()) {
            for (Category cat : shoesCategories) {
                // Rename based on type
                if (cat.getType().equals("MEN")) {
                    cat.setName("Men's Shoes");
                    categoryRepository.save(cat);
                } else if (cat.getType().equals("WOMEN")) {
                    cat.setName("Women's Shoes");
                    categoryRepository.save(cat);
                }
            }
        }
        
        // Always ensure all required categories exist
        initializeCategories();
    }

    private void initializeCategories() {
        // Helper method to create category if it doesn't exist
        createCategoryIfNotExists("T-Shirts", "MEN");
        createCategoryIfNotExists("Jeans", "MEN");
        createCategoryIfNotExists("Shirts", "MEN");
        createCategoryIfNotExists("Jackets", "MEN");
        createCategoryIfNotExists("Men's Shoes", "MEN");
        createCategoryIfNotExists("Accessories", "MEN");
        
        createCategoryIfNotExists("Dresses", "WOMEN");
        createCategoryIfNotExists("Tops", "WOMEN");
        createCategoryIfNotExists("Pants", "WOMEN");
        createCategoryIfNotExists("Skirts", "WOMEN");
        createCategoryIfNotExists("Women's Shoes", "WOMEN");
        createCategoryIfNotExists("Bags", "WOMEN");
    }
    
    private void createCategoryIfNotExists(String name, String type) {
        // Check if category with this name already exists
        List<Category> existing = categoryRepository.findAll().stream()
            .filter(c -> c.getName().equals(name))
            .toList();
        
        if (existing.isEmpty()) {
            Category category = new Category();
            category.setName(name);
            category.setType(type);
            categoryRepository.save(category);
        }
    }

    private void initializeProducts() {
        List<Category> categories = categoryRepository.findAll();
        
        // Get categories by name (more reliable than index)
        Category menTshirts = findCategoryByName(categories, "T-Shirts");
        Category menJeans = findCategoryByName(categories, "Jeans");
        Category menShirts = findCategoryByName(categories, "Shirts");
        Category menJackets = findCategoryByName(categories, "Jackets");
        Category menShoes = findCategoryByName(categories, "Men's Shoes");
        Category womenDresses = findCategoryByName(categories, "Dresses");
        Category womenTops = findCategoryByName(categories, "Tops");
        Category womenPants = findCategoryByName(categories, "Pants");
        Category womenSkirts = findCategoryByName(categories, "Skirts");
        Category womenShoes = findCategoryByName(categories, "Women's Shoes");
        Category womenBags = findCategoryByName(categories, "Bags");

        // Men's Products
        createProduct("Classic White T-Shirt", "Comfortable cotton t-shirt perfect for everyday wear", 
            29.99, "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500", "MEN", menTshirts, 50);
        createProduct("Black Premium T-Shirt", "Premium quality black t-shirt with modern fit", 
            34.99, "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500", "MEN", menTshirts, 45);
        createProduct("Navy Blue T-Shirt", "Soft cotton navy blue t-shirt", 
            29.99, "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500", "MEN", menTshirts, 40);
        createProduct("Gray V-Neck T-Shirt", "Comfortable v-neck t-shirt in gray", 
            27.99, "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500", "MEN", menTshirts, 35);

        createProduct("Classic Blue Jeans", "Classic fit blue denim jeans", 
            79.99, "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500", "MEN", menJeans, 30);
        createProduct("Slim Fit Black Jeans", "Modern slim fit black jeans", 
            89.99, "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500", "MEN", menJeans, 25);
        createProduct("Distressed Blue Jeans", "Stylish distressed blue jeans", 
            95.99, "https://images.unsplash.com/photo-1582418702059-97ebaf8e0c0a?w=500", "MEN", menJeans, 20);
        createProduct("Straight Fit Jeans", "Comfortable straight fit jeans", 
            74.99, "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500", "MEN", menJeans, 28);

        createProduct("White Dress Shirt", "Formal white dress shirt", 
            59.99, "https://images.unsplash.com/photo-1594938291221-94f313c0f1a1?w=500", "MEN", menShirts, 22);
        createProduct("Blue Casual Shirt", "Comfortable blue casual shirt", 
            49.99, "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500", "MEN", menShirts, 30);
        createProduct("Plaid Flannel Shirt", "Warm plaid flannel shirt", 
            54.99, "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500", "MEN", menShirts, 18);
        createProduct("Striped Button Shirt", "Classic striped button-down shirt", 
            52.99, "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500", "MEN", menShirts, 25);

        createProduct("Leather Jacket", "Genuine leather jacket", 
            199.99, "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500", "MEN", menJackets, 15);
        createProduct("Denim Jacket", "Classic blue denim jacket", 
            89.99, "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500", "MEN", menJackets, 20);
        createProduct("Bomber Jacket", "Stylish bomber jacket", 
            119.99, "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500", "MEN", menJackets, 18);
        createProduct("Winter Parka", "Warm winter parka jacket", 
            149.99, "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500", "MEN", menJackets, 12);

        createProduct("Classic Sneakers", "Comfortable white sneakers", 
            79.99, "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", "MEN", menShoes, 40);
        createProduct("Leather Dress Shoes", "Formal black leather shoes", 
            129.99, "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500", "MEN", menShoes, 25);
        createProduct("Running Shoes", "High-performance running shoes", 
            99.99, "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", "MEN", menShoes, 35);
        createProduct("Casual Loafers", "Comfortable brown loafers", 
            89.99, "https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=500", "MEN", menShoes, 30);

        // Women's Products
        createProduct("Floral Summer Dress", "Beautiful floral print summer dress", 
            69.99, "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500", "WOMEN", womenDresses, 25);
        createProduct("Little Black Dress", "Classic elegant black dress", 
            89.99, "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500", "WOMEN", womenDresses, 20);
        createProduct("Maxi Evening Dress", "Elegant maxi dress for evening", 
            119.99, "https://images.unsplash.com/photo-1566479179817-4c0c8c8b0b5a?w=500", "WOMEN", womenDresses, 15);
        createProduct("Casual Midi Dress", "Comfortable casual midi dress", 
            59.99, "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500", "WOMEN", womenDresses, 30);

        createProduct("White Blouse", "Elegant white blouse", 
            49.99, "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500", "WOMEN", womenTops, 35);
        createProduct("Striped T-Shirt", "Classic striped t-shirt", 
            34.99, "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=500", "WOMEN", womenTops, 40);
        createProduct("Silk Blouse", "Luxurious silk blouse", 
            79.99, "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500", "WOMEN", womenTops, 20);
        createProduct("Crop Top", "Trendy crop top", 
            29.99, "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=500", "WOMEN", womenTops, 28);

        createProduct("High-Waisted Jeans", "Stylish high-waisted jeans", 
            79.99, "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500", "WOMEN", womenPants, 30);
        createProduct("Wide Leg Pants", "Comfortable wide leg pants", 
            69.99, "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=500", "WOMEN", womenPants, 25);
        createProduct("Skinny Jeans", "Classic skinny fit jeans", 
            74.99, "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500", "WOMEN", womenPants, 32);
        createProduct("Palazzo Pants", "Elegant palazzo pants", 
            64.99, "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=500", "WOMEN", womenPants, 22);

        createProduct("A-Line Skirt", "Classic A-line skirt", 
            54.99, "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500", "WOMEN", womenSkirts, 20);
        createProduct("Pencil Skirt", "Professional pencil skirt", 
            59.99, "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500", "WOMEN", womenSkirts, 18);
        createProduct("Pleated Skirt", "Stylish pleated skirt", 
            49.99, "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500", "WOMEN", womenSkirts, 24);
        createProduct("Maxi Skirt", "Flowing maxi skirt", 
            64.99, "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500", "WOMEN", womenSkirts, 16);

        createProduct("High Heels", "Elegant black high heels", 
            89.99, "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500", "WOMEN", womenShoes, 30);
        createProduct("Ankle Boots", "Stylish ankle boots", 
            99.99, "https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=500", "WOMEN", womenShoes, 25);
        createProduct("Sneakers", "Comfortable white sneakers", 
            69.99, "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", "WOMEN", womenShoes, 40);
        createProduct("Sandals", "Summer sandals", 
            49.99, "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500", "WOMEN", womenShoes, 35);

        createProduct("Leather Handbag", "Elegant leather handbag", 
            129.99, "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500", "WOMEN", womenBags, 20);
        createProduct("Crossbody Bag", "Stylish crossbody bag", 
            79.99, "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500", "WOMEN", womenBags, 30);
        createProduct("Tote Bag", "Spacious tote bag", 
            59.99, "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500", "WOMEN", womenBags, 25);
        createProduct("Clutch Bag", "Evening clutch bag", 
            49.99, "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500", "WOMEN", womenBags, 28);
    }

    private Category findCategoryByName(List<Category> categories, String name) {
        return categories.stream()
            .filter(c -> c.getName().equals(name))
            .findFirst()
            .orElseThrow(() -> {
                String available = categories.stream()
                    .map(c -> c.getName() + " (" + c.getType() + ")")
                    .reduce((a, b) -> a + ", " + b)
                    .orElse("none");
                return new RuntimeException("Category not found: " + name + ". Available categories: " + available);
            });
    }
    
    private void createProduct(String name, String description, double price, String imageUrl, String type, Category category, int stock) {
        // Check if product already exists
        List<Product> existing = productRepository.findAll().stream()
            .filter(p -> p.getName().equals(name) && p.getType().equals(type))
            .toList();
        
        if (existing.isEmpty()) {
            Product product = new Product();
            product.setName(name);
            product.setDescription(description);
            product.setPrice(BigDecimal.valueOf(price));
            product.setImageUrl(imageUrl);
            product.setType(type);
            product.setCategory(category);
            product.setStock(stock);
            productRepository.save(product);
        }
    }

    private void initializeUsers() {
        // Check and update existing users or create new ones
        createOrUpdateUser("admin", "password123", "admin@wearhouse.com", "Admin User", "ADMIN");
        createOrUpdateUser("john_doe", "password123", "john@example.com", "John Doe", "USER");
        createOrUpdateUser("jane_smith", "password123", "jane@example.com", "Jane Smith", "USER");
        createOrUpdateUser("mike_wilson", "password123", "mike@example.com", "Mike Wilson", "USER");
    }
    
    private void createOrUpdateUser(String username, String password, String email, String fullName, String role) {
        User user = userRepository.findByUsername(username).orElse(null);
        
        if (user == null) {
            // Create new user
            user = new User();
            user.setUsername(username);
            user.setPassword(passwordEncoder.encode(password));
            user.setEmail(email);
            user.setFullName(fullName);
            user.setRole(role);
            userRepository.save(user);
        } else {
            // Update existing user - ensure password is correctly encoded
            if (!passwordEncoder.matches(password, user.getPassword())) {
                user.setPassword(passwordEncoder.encode(password));
                user.setEmail(email);
                user.setFullName(fullName);
                user.setRole(role);
                userRepository.save(user);
            }
        }
    }
}

