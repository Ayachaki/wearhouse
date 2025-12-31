package com.wearhouse.config;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Component
@Order(1) // Run before DataInitializer
public class DatabaseMigration implements CommandLineRunner {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        try {
            // Check if user_id column allows NULL
            String checkColumnQuery = "SELECT IS_NULLABLE FROM INFORMATION_SCHEMA.COLUMNS " +
                    "WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'orders' AND COLUMN_NAME = 'user_id'";
            
            Object result = entityManager.createNativeQuery(checkColumnQuery).getSingleResult();
            String isNullable = result != null ? result.toString() : "NO";
            
            if ("NO".equals(isNullable)) {
                // Modify user_id to allow NULL
                entityManager.createNativeQuery("ALTER TABLE orders MODIFY COLUMN user_id BIGINT NULL").executeUpdate();
            }
            
            // Check and add customer_name column if it doesn't exist
            String checkCustomerNameQuery = "SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS " +
                    "WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'orders' AND COLUMN_NAME = 'customer_name'";
            
            Long customerNameExists = ((Number) entityManager.createNativeQuery(checkCustomerNameQuery).getSingleResult()).longValue();
            if (customerNameExists == 0) {
                entityManager.createNativeQuery("ALTER TABLE orders ADD COLUMN customer_name VARCHAR(255) NULL").executeUpdate();
            }
            
            // Check and add phone_number column if it doesn't exist
            String checkPhoneNumberQuery = "SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS " +
                    "WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'orders' AND COLUMN_NAME = 'phone_number'";
            
            Long phoneNumberExists = ((Number) entityManager.createNativeQuery(checkPhoneNumberQuery).getSingleResult()).longValue();
            if (phoneNumberExists == 0) {
                entityManager.createNativeQuery("ALTER TABLE orders ADD COLUMN phone_number VARCHAR(255) NULL").executeUpdate();
            }
            
        } catch (Exception e) {
            // Migration already done or table doesn't exist yet (will be created by Hibernate)
            // Silently continue
        }
    }
}

