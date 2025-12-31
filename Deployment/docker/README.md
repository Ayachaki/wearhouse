# Docker Deployment Guide

## Quick Start

1. **Copy environment file:**
```bash
cp Deployment/docker/.env.example Deployment/docker/.env
```

2. **Edit environment variables:**
```bash
nano Deployment/docker/.env
```

3. **Start all services:**
```bash
cd Deployment/docker
docker-compose up -d
```

4. **View logs:**
```bash
docker-compose logs -f
```

5. **Stop services:**
```bash
docker-compose down
```

## Services

- **MySQL**: Database on port 3306
- **Backend**: Spring Boot API on port 8080
- **Frontend**: React app on port 3000

## Building Images

From project root:
```bash
# Build backend
docker build -f Deployment/docker/backend/Dockerfile -t wearhouse-backend:latest .

# Build frontend
docker build -f Deployment/docker/frontend/Dockerfile -t wearhouse-frontend:latest .
```

## Production Deployment

For production, use environment-specific docker-compose files and configure:
- Strong passwords
- JWT secrets
- SSL certificates
- Resource limits

