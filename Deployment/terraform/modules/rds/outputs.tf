output "db_endpoint" {
  value       = aws_db_instance.main.endpoint
  description = "RDS instance endpoint"
}

output "db_address" {
  value       = aws_db_instance.main.address
  description = "RDS instance address"
}

output "db_port" {
  value       = aws_db_instance.main.port
  description = "RDS instance port"
}

