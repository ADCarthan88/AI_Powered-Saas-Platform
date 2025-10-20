#!/bin/bash

echo "Building and deploying AI SaaS Platform..."

# Build Docker images
docker-compose build

# Apply Terraform infrastructure
cd infrastructure/terraform
terraform init
terraform plan
terraform apply -auto-approve

# Deploy to Kubernetes
cd ../kubernetes
kubectl apply -f deployment.yaml

echo "Deployment complete!"
