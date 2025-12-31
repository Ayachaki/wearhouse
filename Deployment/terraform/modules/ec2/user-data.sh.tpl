#!/bin/bash
set -e

# Update system
yum update -y

# Install Docker
yum install -y docker
systemctl start docker
systemctl enable docker
usermod -a -G docker ec2-user

# Install Docker Compose
curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose

# Install AWS CLI
yum install -y aws-cli

# Create application directory
mkdir -p /opt/${project_name}
cd /opt/${project_name}

# Clone repository (replace with your actual repository)
# git clone https://github.com/your-org/${project_name}.git .

# Or use S3 to download application files
# aws s3 cp s3://${project_name}-${environment}-deployments/app.tar.gz .
# tar -xzf app.tar.gz

# Create environment file
cat > .env <<EOF
DB_HOST=${db_endpoint}
DB_PORT=3306
DB_DATABASE=${db_name}
DB_USERNAME=${db_username}
DB_PASSWORD=${db_password}
JWT_SECRET=${jwt_secret}
JWT_EXPIRATION=86400000
FILE_UPLOAD_DIR=/app/uploads
S3_BUCKET_NAME=${s3_bucket_name}
REACT_APP_API_URL=http://localhost:8080
EOF

# Start application with Docker Compose
# docker-compose up -d

# Install CloudWatch agent for logging
yum install -y amazon-cloudwatch-agent

