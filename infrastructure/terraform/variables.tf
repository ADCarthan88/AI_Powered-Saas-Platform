variable "aws_region" {
  default = "us-west-2"
}

variable "db_password" {
  type      = string
  sensitive = true
}
