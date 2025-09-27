# Docker Deployment Guide

This guide covers Docker deployment options for the PDF Protection System, including development and production configurations.

## Overview

The application includes a multi-stage Dockerfile optimized for production deployment with:

- **Multi-stage Build**: Separate build and runtime stages
- **Security**: Non-root user execution
- **Optimization**: Minimal production image size
- **Dependencies**: Includes qpdf for PDF processing

## Quick Start

### Using Package Scripts

The project includes convenient npm scripts for Docker operations:

```bash
# Build Docker image
pnpm docker:build

# Run container
pnpm docker:run

# Stop container
pnpm docker:stop

# Clean up (remove container and image)
pnpm docker:clean
```

### Manual Docker Commands

```bash
# Build the image
docker build -t pdf-protection-system .

# Run the container
docker run -d \
  --name pdf-protection-app \
  -p 3000:3000 \
  -e AWS_ACCESS_KEY_ID=your_key \
  -e AWS_SECRET_ACCESS_KEY=your_secret \
  -e AWS_REGION=your_region \
  -e AWS_S3_BUCKET_NAME=your_bucket \
  pdf-protection-system

# View logs
docker logs pdf-protection-app

# Stop container
docker stop pdf-protection-app

# Remove container
docker rm pdf-protection-app
```

## Dockerfile Details

### Multi-Stage Build

The Dockerfile uses a two-stage build process:

1. **Builder Stage**: Node.js environment for building the Next.js application
2. **Production Stage**: Minimal runtime image with the built application

```dockerfile
# Stage 1: Build
FROM node:18-alpine AS builder
# ... build dependencies and application

# Stage 2: Production
FROM node:18-alpine AS runner
# ... copy built application and run
```

### Key Features

- **Node.js 18 Alpine**: Small, secure base image
- **Non-root User**: Application runs as `nextjs` user (UID 1001)
- **Standalone Output**: Next.js standalone build for optimal Docker deployment
- **qpdf Included**: PDF processing tool pre-installed
- **Environment Variables**: Support for runtime configuration

## Environment Variables

When running the Docker container, provide these environment variables:

```bash
-e AWS_ACCESS_KEY_ID=your_access_key_id \
-e AWS_SECRET_ACCESS_KEY=your_secret_access_key \
-e AWS_REGION=us-east-1 \
-e AWS_S3_BUCKET_NAME=your-bucket-name \
-e NODE_ENV=production
```

### Optional Variables

```bash
-e PDF_ENCRYPTION_PASSWORD=custom_password  # Override default
-e PORT=3000                               # Custom port
```

## Development Deployment

### Development Dockerfile

For development with hot reload, create a `Dockerfile.dev`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy package files
COPY package.json pnpm-lock.yaml ./
RUN pnpm install

# Copy source code
COPY . .

# Expose port
EXPOSE 3000

# Start development server
CMD ["pnpm", "dev"]
```

### Development Docker Compose

```yaml
version: '3.8'
services:
  app:
    build:
      context: .
      dockerfile: Dockerfile.dev
    ports:
      - "3000:3000"
    volumes:
      - .:/app
      - /app/node_modules
      - /app/.next
    environment:
      - AWS_ACCESS_KEY_ID=${AWS_ACCESS_KEY_ID}
      - AWS_SECRET_ACCESS_KEY=${AWS_SECRET_ACCESS_KEY}
      - AWS_REGION=${AWS_REGION}
      - AWS_S3_BUCKET_NAME=${AWS_S3_BUCKET_NAME}
      - NODE_ENV=development
```

## Production Deployment

### Production Dockerfile

The default Dockerfile is optimized for production:

```dockerfile
# Multi-stage build for optimal image size
FROM node:18-alpine AS builder
# ... build stage

FROM node:18-alpine AS runner
# ... production stage with minimal footprint
```

### Production Docker Compose

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "80:3000"
    environment:
      - NODE_ENV=production
      - AWS_ACCESS_KEY_ID=${AWS_ACCESS_KEY_ID}
      - AWS_SECRET_ACCESS_KEY=${AWS_SECRET_ACCESS_KEY}
      - AWS_REGION=${AWS_REGION}
      - AWS_S3_BUCKET_NAME=${AWS_S3_BUCKET_NAME}
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/files"]
      interval: 30s
      timeout: 10s
      retries: 3
```

## Security Considerations

### Non-root Execution

The application runs as a non-root user for security:

```dockerfile
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs
USER nextjs
```

### Environment Variable Security

- Never pass sensitive data as command-line arguments
- Use Docker secrets or environment files in production
- Rotate AWS credentials regularly

### Network Security

- Use internal networks for container communication
- Implement proper firewall rules
- Use HTTPS in production

## Performance Optimization

### Image Size Optimization

- **Multi-stage Build**: Reduces final image size
- **Alpine Linux**: Smaller base image
- **Dependency Cleanup**: Removes development dependencies

### Runtime Performance

- **Standalone Build**: Optimized Next.js output
- **Static Assets**: Properly cached static files
- **Memory Limits**: Configure appropriate resource limits

```yaml
services:
  app:
    deploy:
      resources:
        limits:
          memory: 512M
        reservations:
          memory: 256M
```

## Monitoring and Logging

### Health Checks

Add health checks to your Docker setup:

```yaml
healthcheck:
  test: ["CMD", "curl", "-f", "http://localhost:3000/api/files"]
  interval: 30s
  timeout: 10s
  retries: 3
  start_period: 40s
```

### Log Management

- **Container Logs**: Use `docker logs` for debugging
- **Log Rotation**: Configure appropriate log rotation
- **Centralized Logging**: Consider shipping logs to external service

## Troubleshooting

### Common Issues

1. **Build Fails**
   ```bash
   # Clear Docker cache
   docker builder prune

   # Rebuild without cache
   docker build --no-cache -t pdf-protection-system .
   ```

2. **Container Won't Start**
   ```bash
   # Check logs
   docker logs <container-name>

   # Verify environment variables
   docker inspect <container-name>
   ```

3. **S3 Connection Issues**
   ```bash
   # Test AWS credentials inside container
   docker exec -it <container-name> aws s3 ls

   # Verify environment variables are passed
   docker run --rm -e AWS_ACCESS_KEY_ID=test pdf-protection-system env
   ```

4. **Port Conflicts**
   ```bash
   # Find used ports
   docker ps

   # Use different host port
   docker run -p 3001:3000 pdf-protection-system
   ```

### Debug Mode

Run container with debug logging:

```bash
docker run -e NODE_ENV=development \
  -e DEBUG=* \
  pdf-protection-system
```

## Scaling and High Availability

### Load Balancing

For multiple instances:

```yaml
version: '3.8'
services:
  app:
    image: pdf-protection-system
    deploy:
      replicas: 3
    # ... other configuration
```

### Reverse Proxy

Use nginx or similar for load balancing:

```nginx
upstream pdf_app {
    server app1:3000;
    server app2:3000;
    server app3:3000;
}

server {
    listen 80;
    location / {
        proxy_pass http://pdf_app;
    }
}
```

## Cloud Deployment

### AWS ECS

```bash
# Build and push image
docker build -t your-registry/pdf-protection-system .
docker push your-registry/pdf-protection-system

# Deploy to ECS
aws ecs update-service --cluster your-cluster --service your-service
```

### Google Cloud Run

```bash
gcloud run deploy pdf-protection-system \
  --image your-registry/pdf-protection-system \
  --platform managed \
  --region your-region \
  --set-env-vars AWS_ACCESS_KEY_ID=your_key,AWS_SECRET_ACCESS_KEY=your_secret
```

### Azure Container Instances

```bash
az container create \
  --resource-group your-group \
  --name pdf-protection-system \
  --image your-registry/pdf-protection-system \
  --environment-variables AWS_ACCESS_KEY_ID=your_key AWS_SECRET_ACCESS_KEY=your_secret
```

## Best Practices

1. **Security**: Always use non-root users and secure environment variables
2. **Updates**: Regularly update base images and dependencies
3. **Monitoring**: Implement health checks and monitoring
4. **Backups**: Regular backups of application data
5. **Logging**: Centralized logging for production environments
6. **Resource Limits**: Set appropriate CPU and memory limits
7. **Health Checks**: Implement proper health check endpoints

## Support

For Docker-related issues:
- Check container logs with `docker logs`
- Verify environment variables are correctly set
- Ensure all required ports are exposed
- Test AWS S3 connectivity inside the container
