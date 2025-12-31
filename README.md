# WearHouse - E-commerce Website

A full-stack e-commerce website for clothing (Men's & Women's) built with Spring Boot backend and React frontend.

## Features

- **User Features:**
  - Browse products by category (Men's/Women's)
  - View product details
  - Place orders (COD - Cash on Delivery)
  - View order history
  - User authentication (Sign In/Sign Up)
  - Product suggestions and latest products carousel

- **Admin Features:**
  - View all orders, users, and products
  - Confirm/Cancel orders
  - Manage products (Create, Update, Delete)
  - Upload product images
  - Set product suggestions
  - Admin dashboard with filtering

## Tech Stack

- **Backend:** Spring Boot 3.2.0, Java 17
- **Frontend:** React 18.2.0
- **Database:** MySQL 8.0+
- **Authentication:** JWT (JSON Web Tokens)
- **Security:** Spring Security
- **File Storage:** Local file system

## Prerequisites

Before starting, ensure you have the following installed:

- **Java 17 or higher** - [Download Java](https://www.oracle.com/java/technologies/downloads/)
- **Maven 3.6+** (or use Maven Wrapper included in project)
- **Node.js 16+ and npm** - [Download Node.js](https://nodejs.org/)
- **MySQL 8.0+** - [Download MySQL](https://dev.mysql.com/downloads/)

## Quick Start Guide

### 1. Database Setup

1. Start MySQL server
2. Create the database:
```sql
CREATE DATABASE wearhouse;
```

3. Configure database connection in `backend/src/main/resources/application.properties`:
```properties
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=wearhouse
DB_USERNAME=root
DB_PASSWORD=your_password
```

Or set environment variables:
- `DB_HOST` (default: 127.0.0.1)
- `DB_PORT` (default: 3306)
- `DB_DATABASE` (default: wearhouse)
- `DB_USERNAME` (default: root)
- `DB_PASSWORD` (default: empty)

### 2. Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. **Configure JAVA_HOME** (if not already set):

   **Windows:**
   ```powershell
   # Temporary (current session)
   $env:JAVA_HOME = "C:\Program Files\Java\jdk-17"
   
   # Or set permanently via System Environment Variables
   # Win + R → sysdm.cpl → Advanced → Environment Variables
   ```

   **Linux/Mac:**
   ```bash
   export JAVA_HOME=/usr/lib/jvm/java-17-openjdk
   ```

3. **Build and run:**

   **Option 1: Using Maven Wrapper (Recommended)**
   ```bash
   # Windows
   .\mvnw.cmd clean install
   .\mvnw.cmd spring-boot:run
   
   # Linux/Mac
   ./mvnw clean install
   ./mvnw spring-boot:run
   ```

   **Option 2: Using Maven (if installed globally)**
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

The backend will start on `http://localhost:8080`

**Note:** On first run, the application will automatically:
- Create database tables
- Initialize categories
- Create demo products (if database is empty)
- Create demo users (see Demo Credentials below)

### 3. Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will start on `http://localhost:3000` and automatically open in your browser.

### 4. Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8080/api

## Demo Credentials

The following demo accounts are automatically created on first run:

### Admin Account
- **Username:** `admin`
- **Password:** `password123`
- **Access:** Full admin dashboard with product, order, and user management

### User Accounts
- **Username:** `john_doe` | **Password:** `password123`
- **Username:** `jane_smith` | **Password:** `password123`
- **Username:** `mike_wilson` | **Password:** `password123`

**Note:** These credentials are for development/testing purposes only. Change them in production!

## Configuration

### Backend Configuration

Edit `backend/src/main/resources/application.properties`:

```properties
# Database Configuration
spring.datasource.url=jdbc:mysql://${DB_HOST:127.0.0.1}:${DB_PORT:3306}/${DB_DATABASE:wearhouse}?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:}

# JWT Configuration
jwt.secret=${JWT_SECRET:wearhouseSecretKeyForJWTTokenGeneration2024}
jwt.expiration=${JWT_EXPIRATION:86400000}

# File Upload
file.upload-dir=uploads
spring.servlet.multipart.max-file-size=10MB
spring.servlet.multipart.max-request-size=10MB

# Server Port
server.port=8080
```

### Frontend Configuration

The frontend is configured to connect to `http://localhost:8080` by default. To change the backend URL, edit `frontend/src/services/api.js`:

```javascript
const API_URL = 'http://localhost:8080/api';
```

## Project Structure

```
WearHouse/
├── backend/                    # Spring Boot backend
│   ├── src/main/java/com/wearhouse/
│   │   ├── entity/            # JPA entities
│   │   ├── repository/        # Data repositories
│   │   ├── service/           # Business logic
│   │   ├── controller/        # REST controllers
│   │   ├── dto/              # Data transfer objects
│   │   ├── config/           # Configuration classes
│   │   ├── security/         # Security configuration
│   │   └── util/             # Utilities
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── migration.sql
│   └── pom.xml
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API services
│   │   ├── context/          # React context
│   │   ├── utils/            # Utility functions
│   │   └── App.js
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/type/{type}` - Get products by type (MEN/WOMEN)
- `GET /api/products/category/{categoryId}` - Get products by category
- `GET /api/products/latest` - Get latest products

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/type/{type}` - Get categories by type

### Orders
- `POST /api/orders` - Create new order (guest or authenticated)
- `GET /api/orders/my-orders` - Get user's orders (requires authentication)

### Admin (requires ADMIN role)
- `GET /api/admin/orders` - Get all orders
- `GET /api/admin/orders/status/{status}` - Get orders by status
- `PUT /api/admin/orders/{orderId}/status` - Update order status
- `DELETE /api/admin/orders/{orderId}` - Delete order
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/{userId}` - Delete user
- `GET /api/admin/products` - Get all products
- `GET /api/admin/products/{productId}` - Get product by ID
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/{productId}` - Update product
- `DELETE /api/admin/products/{productId}` - Delete product
- `POST /api/admin/upload` - Upload product image

## Deployment

### Building for Production

**Backend:**
```bash
cd backend
mvn clean package
java -jar target/wearhouse-backend-1.0.0.jar
```

**Frontend:**
```bash
cd frontend
npm run build
# Serve the build folder using a web server (nginx, Apache, etc.)
```

### Environment Variables for Production

Set the following environment variables:

**Backend:**
- `DB_HOST` - Database host
- `DB_PORT` - Database port
- `DB_DATABASE` - Database name
- `DB_USERNAME` - Database username
- `DB_PASSWORD` - Database password
- `JWT_SECRET` - JWT secret key (use a strong random string)
- `JWT_EXPIRATION` - JWT expiration time in milliseconds

**Frontend:**
- Update `API_URL` in `frontend/src/services/api.js` to point to your production backend URL

## Troubleshooting

### Backend won't start
- Check if Java 17+ is installed: `java -version`
- Check if MySQL is running
- Verify database credentials in `application.properties`
- Check if port 8080 is available

### Frontend won't start
- Check if Node.js 16+ is installed: `node -v`
- Delete `node_modules` and `package-lock.json`, then run `npm install` again
- Check if port 3000 is available

### Database connection errors
- Verify MySQL is running
- Check database credentials
- Ensure database `wearhouse` exists
- Check firewall settings

### Image upload not working
- Ensure `uploads` directory exists in backend root
- Check file permissions
- Verify `file.upload-dir` in `application.properties`

## Git Configuration

The repository includes a `.gitignore` file at the root that excludes:

- **Backend packages:** `backend/target/`, `backend/.mvn/`, compiled classes
- **Frontend packages:** `frontend/node_modules/`, `frontend/build/`
- **Uploaded files:** `backend/uploads/` (user-uploaded images)
- **IDE files:** `.idea/`, `.vscode/`, etc.
- **Environment files:** `.env`, `.env.local`, etc.
- **Logs and temporary files**

### First Time Setup

If you're cloning this repository:

1. **Clone the repository:**
```bash
git clone <repository-url>
cd WearHouse
```

2. **Install backend dependencies** (Maven will download automatically):
```bash
cd backend
# Maven wrapper will download dependencies automatically
```

3. **Install frontend dependencies:**
```bash
cd frontend
npm install
```

### Pushing to GitHub

The `.gitignore` file ensures that:
- ✅ Source code is pushed
- ✅ Configuration files are pushed
- ❌ `node_modules/` is NOT pushed
- ❌ `target/` (Maven build) is NOT pushed
- ❌ `uploads/` (user files) is NOT pushed
- ❌ IDE configuration files are NOT pushed

**Important:** Never commit:
- `node_modules/` folder
- `target/` folder
- `.env` files with sensitive data
- Uploaded user files

## Deployment

### Quick Setup on New Computer

**✅ YES - The backend automatically creates all tables and inserts data!**

On a new computer, you only need to:
1. Create an **empty** MySQL database named `wearhouse`
2. Install Java 17+ and Maven
3. Install Node.js 18+ and npm
4. Configure environment variables (or edit `application.properties`)
5. Start backend → Tables and data created automatically
6. Start frontend

**See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed step-by-step instructions.**

### Advanced Deployment

All deployment configurations are located in the `Deployment/` folder. These are **static configuration files** that will NOT trigger any automatic actions when pushed to GitHub.

For detailed deployment instructions including Docker, Terraform, and CI/CD setup, see [Deployment/DEPLOYMENT.md](Deployment/DEPLOYMENT.md).

### Quick Docker Deployment

```bash
cd Deployment/docker
cp .env.example .env
# Edit .env with your configuration
docker-compose up -d
```

### AWS Deployment with Terraform

```bash
cd Deployment/terraform
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your AWS configuration
terraform init
terraform plan
terraform apply
```

### Deployment Folder Contents

- `docker/` - Docker configurations and docker-compose
- `terraform/` - AWS infrastructure as code
- `jenkins/` - CI/CD pipeline configuration
- `selenium/` - Automated testing setup
- `sonarqube/` - Code quality analysis configuration

## License

This project is created for educational purposes.
