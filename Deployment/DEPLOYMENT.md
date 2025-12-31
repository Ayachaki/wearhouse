# Deployment Guide - WearHouse E-commerce

This guide covers deployment using Docker, Terraform, and CI/CD tools.

## Table of Contents

1. [Docker Deployment](#docker-deployment)
2. [AWS Deployment with Terraform](#aws-deployment-with-terraform)
3. [CI/CD Setup](#cicd-setup)
4. [Testing](#testing)

## Docker Deployment

### Prerequisites

- Docker Engine 20.10+
- Docker Compose 2.0+

### Local Development

1. **Copy environment file:**
```bash
cp Deployment/docker/.env.example Deployment/docker/.env
```

2. **Edit environment variables:**
```bash
nano Deployment/docker/.env
```

3. **Start services:**
```bash
cd Deployment/docker
docker-compose up -d
```

4. **Check logs:**
```bash
docker-compose logs -f
```

5. **Stop services:**
```bash
docker-compose down
```

### Production Build

```bash
# Build images
docker build -f Deployment/docker/backend/Dockerfile -t wearhouse-backend:latest .
docker build -f Deployment/docker/frontend/Dockerfile -t wearhouse-frontend:latest .

# Run with docker-compose
cd Deployment/docker
docker-compose -f docker-compose.yml up -d
```

## AWS Deployment with Terraform

### Prerequisites

- Terraform 1.0+
- AWS CLI configured
- AWS account with appropriate permissions

### Setup

1. **Initialize Terraform:**
```bash
cd Deployment/terraform
terraform init
```

2. **Create terraform.tfvars:**
```bash
cd Deployment/terraform
cat > terraform.tfvars <<EOF
aws_region      = "us-east-1"
project_name    = "wearhouse"
environment     = "production"
db_name         = "wearhouse"
db_username     = "admin"
db_password     = "your-secure-password"
db_instance_class = "db.t3.small"
instance_type   = "t3.medium"
key_pair_name   = "your-key-pair-name"
jwt_secret      = "your-jwt-secret-key"
min_size        = 2
max_size        = 4
desired_capacity = 2
EOF
```

3. **Plan deployment:**
```bash
terraform plan
```

4. **Apply configuration:**
```bash
terraform apply
```

5. **Get outputs:**
```bash
terraform output
```

### Infrastructure Components

- **VPC**: Custom VPC with public and private subnets
- **RDS**: MySQL 8.0 database in private subnets
- **EC2**: Auto Scaling Group for application servers
- **ALB**: Application Load Balancer for traffic distribution
- **S3**: Bucket for file uploads

## CI/CD Setup

### Jenkins

1. **Install Jenkins plugins:**
   - Docker Pipeline
   - Terraform
   - SonarQube Scanner

2. **Configure SonarQube:**
   - Add SonarQube server in Jenkins
   - Configure credentials

3. **Create Jenkins job:**
   - Use the provided `jenkins/Jenkinsfile`
   - Configure Docker registry credentials
   - Set AWS credentials for deployment

### SonarQube

1. **Start SonarQube:**
```bash
docker run -d --name sonarqube -p 9000:9000 sonarqube:lts-community
```

2. **Configure project:**
   - Use `Deployment/sonarqube/sonar-project.properties`
   - Update project key and name

3. **Run analysis:**
```bash
cd backend
mvn sonar:sonar
```

## Testing

### Selenium Tests

1. **Start Selenium Grid:**
```bash
cd Deployment/selenium
docker-compose -f docker-compose.test.yml up -d
```

2. **Run tests:**
```bash
docker-compose -f docker-compose.test.yml run test-runner
```

3. **View reports:**
```bash
open Deployment/selenium/reports/report.html
```

### Manual Testing

1. **Backend Health Check:**
```bash
curl http://localhost:8080/api/products
```

2. **Frontend Health Check:**
```bash
curl http://localhost:3000/health
```

## Environment Variables

### Backend

- `DB_HOST`: Database host
- `DB_PORT`: Database port (default: 3306)
- `DB_DATABASE`: Database name
- `DB_USERNAME`: Database username
- `DB_PASSWORD`: Database password
- `JWT_SECRET`: JWT secret key
- `JWT_EXPIRATION`: JWT expiration in milliseconds
- `FILE_UPLOAD_DIR`: Directory for file uploads

### Frontend

- `REACT_APP_API_URL`: Backend API URL

## Monitoring

### CloudWatch

- Application logs are automatically sent to CloudWatch
- Set up alarms for error rates and response times

### Health Checks

- Backend: `http://your-domain/api/products`
- Frontend: `http://your-domain/health`

## Troubleshooting

### Docker Issues

```bash
# Check container logs
docker-compose logs backend
docker-compose logs frontend

# Restart services
docker-compose restart

# Rebuild images
docker-compose build --no-cache
```

### Terraform Issues

```bash
# Refresh state
terraform refresh

# Destroy and recreate
terraform destroy
terraform apply
```

### Database Connection Issues

- Verify security groups allow traffic on port 3306
- Check RDS endpoint and credentials
- Ensure database is in same VPC as application

## Security Best Practices

1. **Never commit secrets:**
   - Use environment variables
   - Use AWS Secrets Manager for production

2. **Enable encryption:**
   - RDS encryption at rest
   - S3 bucket encryption
   - HTTPS for ALB (configure SSL certificate)

3. **Network security:**
   - Use private subnets for databases
   - Restrict security group rules
   - Use VPC endpoints for AWS services

4. **Access control:**
   - Use IAM roles for EC2 instances
   - Rotate credentials regularly
   - Enable MFA for AWS console

## Production Checklist

- [ ] All environment variables configured
- [ ] Database backups enabled
- [ ] SSL certificates configured
- [ ] Monitoring and alerts set up
- [ ] Security groups properly configured
- [ ] Auto Scaling configured
- [ ] Load balancer health checks passing
- [ ] Application logs being collected
- [ ] Backup and disaster recovery plan in place

