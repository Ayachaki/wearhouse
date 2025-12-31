output "bucket_name" {
  value       = aws_s3_bucket.uploads.id
  description = "S3 bucket name for uploads"
}

output "bucket_arn" {
  value       = aws_s3_bucket.uploads.arn
  description = "S3 bucket ARN"
}

output "access_key_id" {
  value       = aws_iam_access_key.s3_uploader.id
  description = "IAM access key ID for S3 uploads"
  sensitive   = true
}

output "secret_access_key" {
  value       = aws_iam_access_key.s3_uploader.secret
  description = "IAM secret access key for S3 uploads"
  sensitive   = true
}

