-- Simple migration script to allow guest orders
-- Run this in MySQL: mysql -u root -p wearhouse < migration-simple.sql

USE wearhouse;

-- Modify user_id column to allow NULL values
ALTER TABLE orders MODIFY COLUMN user_id BIGINT NULL;

-- Add customer_name column (ignore error if already exists)
ALTER TABLE orders ADD COLUMN customer_name VARCHAR(255) NULL;

-- Add phone_number column (ignore error if already exists)  
ALTER TABLE orders ADD COLUMN phone_number VARCHAR(255) NULL;

