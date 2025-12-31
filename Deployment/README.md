# Deployment Configuration

This folder contains all deployment-related configurations and scripts for the WearHouse application.

## ⚠️ Important: Static Files Only

**These files are static configuration files and will NOT trigger any automatic actions when pushed to GitHub.** They are:
- Configuration templates
- Infrastructure as Code definitions
- CI/CD pipeline definitions
- Test configurations

**Nothing will execute automatically** - these files are only used when you explicitly run the deployment commands.

## Folder Structure

```
Deployment/
├── docker/              # Docker configurations
│   ├── backend/        # Backend Dockerfile
│   ├── frontend/       # Frontend Dockerfile and nginx config
│   └── docker-compose.yml
├── terraform/          # AWS infrastructure as code
│   ├── modules/        # Reusable Terraform modules
│   └── *.tf           # Main Terraform files
├── jenkins/            # Jenkins CI/CD pipeline
│   └── Jenkinsfile
├── selenium/           # Selenium test automation
│   ├── docker-compose.test.yml
│   └── Dockerfile.test
├── sonarqube/          # Code quality analysis
│   └── sonar-project.properties
└── DEPLOYMENT.md      # Detailed deployment guide
```

## Quick Start

### Docker (Local Development)
```bash
cd Deployment/docker
cp .env.example .env
# Edit .env with your configuration
docker-compose up -d
```

### Terraform (AWS Deployment)
```bash
cd Deployment/terraform
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your AWS configuration
terraform init
terraform plan
terraform apply
```

### Jenkins Pipeline
- Configure Jenkins to use `Deployment/jenkins/Jenkinsfile`
- Set up Docker registry and AWS credentials
- Pipeline will build, test, and deploy automatically

### Selenium Tests
```bash
cd Deployment/selenium
docker-compose -f docker-compose.test.yml up -d
docker-compose -f docker-compose.test.yml run test-runner
```

## Documentation

For detailed instructions, see [DEPLOYMENT.md](DEPLOYMENT.md)

## Security Notes

- Never commit `.env` files or `terraform.tfvars` with real credentials
- Use environment variables or AWS Secrets Manager in production
- All sensitive values are marked in `.gitignore`

