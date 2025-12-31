# Database Setup Instructions

## Important: Create Database First!

Before running the Spring Boot application, you **MUST** create the MySQL database.

### Step 1: Start MySQL Server
Make sure MySQL is running on your system.

### Step 2: Create the Database

**Option A: Using MySQL Command Line**
```bash
mysql -u root -p
```

Then in MySQL:
```sql
CREATE DATABASE wearhouse;
exit;
```

**Option B: Using MySQL Workbench or phpMyAdmin**
1. Open MySQL Workbench or phpMyAdmin
2. Connect to your MySQL server
3. Create a new database named `wearhouse`
4. Use UTF8 character set

### Step 3: Verify Database Credentials

Check `backend/src/main/resources/application.properties`:
```properties
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=wearhouse
DB_USERNAME=root
DB_PASSWORD=
```

Adjust these if your MySQL setup is different.

### Step 4: Run the Application

After creating the database, run:
```bash
cd backend
.\run-springboot.bat
```

The application will:
1. Create all tables automatically (via JPA/Hibernate)
2. Insert demo data (via data.sql)

## Troubleshooting

**Error: "Unknown database 'wearhouse'"**
- Solution: Create the database first (see Step 2)

**Error: "Access denied for user"**
- Solution: Check your MySQL username and password in application.properties

**Error: "Table already exists"**
- Solution: This is normal if you've run the app before. The app will update the schema automatically.

**Error: "Duplicate entry" in data.sql**
- Solution: The app is configured to continue on errors. If data already exists, it will skip duplicates.

**Error: "Column 'user_id' cannot be null"**
- Solution: You need to run the database migration to support guest orders. See "Database Migration" section below.

## Database Migration

If you're upgrading from a previous version that didn't support guest orders, you need to run a migration script.

### Running the Migration

**Option A: Using the provided script (Windows)**
```bash
cd backend
.\migrate-database.bat
```

**Option B: Using PowerShell**
```powershell
cd backend
.\migrate-database.ps1
```

**Option C: Manual SQL execution**
1. Open MySQL command line or MySQL Workbench
2. Connect to your MySQL server
3. Run the SQL commands from `backend/src/main/resources/migration-simple.sql`
   ```sql
   USE wearhouse;
   ALTER TABLE orders MODIFY COLUMN user_id BIGINT NULL;
   ALTER TABLE orders ADD COLUMN customer_name VARCHAR(255) NULL;
   ALTER TABLE orders ADD COLUMN phone_number VARCHAR(255) NULL;
   ```
   Note: If columns already exist, you may see errors which can be safely ignored.

The migration will:
- Modify `user_id` column to allow NULL values (for guest orders)
- Add `customer_name` and `phone_number` columns if they don't exist

