# Backend configuration for Terraform state
# Uncomment and configure when ready to use remote state

# terraform {
#   backend "s3" {
#     bucket = "wearhouse-terraform-state"
#     key    = "terraform.tfstate"
#     region = "us-east-1"
#     encrypt = true
#     dynamodb_table = "terraform-state-lock"
#   }
# }

