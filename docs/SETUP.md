# Setup and Installation Guide

This guide covers the complete setup process for the PDF Protection System, including prerequisites, environment configuration, and deployment options.

## Prerequisites

Before setting up the PDF Protection System, ensure you have the following:

### System Requirements

- **Node.js**: Version 18 or higher
- **Package Manager**: pnpm (recommended) or npm
- **qpdf**: Command-line PDF encryption tool
- **AWS Account**: With S3 bucket access

### Installing qpdf

The application requires `qpdf` for PDF encryption/decryption:

#### Ubuntu/Debian:
```bash
sudo apt-get update
sudo apt-get install qpdf
```

#### macOS:
```bash
brew install qpdf
```

#### Windows:
Download and install from the [official qpdf website](https://qpdf.sourceforge.io/).

#### Docker:
If using Docker, qpdf is included in the container image.

## Environment Configuration

Create a `.env.local` file in the project root with the following variables:

```env
# AWS Configuration
AWS_ACCESS_KEY_ID=your_access_key_id
AWS_SECRET_ACCESS_KEY=your_secret_access_key
AWS_REGION=us-east-1
AWS_S3_BUCKET_NAME=your-pdf-bucket-name

# Application Configuration
NODE_ENV=development

# Optional: Custom encryption password (overrides default)
PDF_ENCRYPTION_PASSWORD=your_custom_password
```

### AWS S3 Setup

1. **Create S3 Bucket**:
   - Go to AWS Console → S3 → Create bucket
   - Choose a unique bucket name
   - Select appropriate region
   - Enable versioning (recommended)

2. **Bucket Policy**:
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Principal": {
           "AWS": "arn:aws:iam::YOUR_ACCOUNT_ID:user/YOUR_USER"
         },
         "Action": [
           "s3:GetObject",
           "s3:PutObject",
           "s3:DeleteObject"
         ],
         "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"
       }
     ]
   }
   ```

3. **CORS Configuration**:
   ```json
   [
     {
       "AllowedHeaders": ["*"],
       "AllowedMethods": ["GET", "PUT", "POST"],
       "AllowedOrigins": ["http://localhost:3000", "https://yourdomain.com"],
       "MaxAgeSeconds": 3000
     }
   ]
   ```

## Installation

### Local Development Setup

1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd pdf-protection-system
   ```

2. **Install Dependencies**:
   ```bash
   pnpm install
   ```

3. **Configure Environment**:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your AWS credentials
   ```

4. **Start Development Server**:
   ```bash
   pnpm dev
   ```

   The application will be available at `http://localhost:3000`

### Production Build

1. **Build the Application**:
   ```bash
   pnpm build
   ```

2. **Start Production Server**:
   ```bash
   pnpm start
   ```

## Docker Deployment

### Building the Docker Image

```bash
# Build the image
pnpm docker:build

# Or manually:
docker build -t pdf-protection-system .
```

### Running with Docker

```bash
# Run the container
pnpm docker:run

# Or manually:
docker run -p 3000:3000 \
  -e AWS_ACCESS_KEY_ID=your_key \
  -e AWS_SECRET_ACCESS_KEY=your_secret \
  -e AWS_REGION=your_region \
  -e AWS_S3_BUCKET_NAME=your_bucket \
  pdf-protection-system
```

### Docker Compose (Optional)

For development with hot reload:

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
```

## Verification

### Testing the Setup

1. **Upload a PDF**:
   - Navigate to the application
   - Upload a test PDF file
   - Verify it appears in the file list

2. **Check S3 Storage**:
   - Go to AWS S3 Console
   - Verify the PDF was uploaded to your bucket
   - Confirm the file is encrypted (cannot be opened directly)

3. **Test Preview**:
   - Click preview on an uploaded PDF
   - Verify the PDF opens correctly in the browser

### Troubleshooting

#### Common Issues

1. **qpdf Command Not Found**:
   ```bash
   # Check if qpdf is installed
   which qpdf

   # Install if missing
   sudo apt-get install qpdf
   ```

2. **AWS Credentials Error**:
   ```bash
   # Verify credentials are set
   aws configure list

   # Test S3 access
   aws s3 ls s3://your-bucket-name
   ```

3. **Port Already in Use**:
   ```bash
   # Find process using port 3000
   lsof -i :3000

   # Kill the process
   kill -9 <PID>
   ```

4. **Build Errors**:
   ```bash
   # Clear Next.js cache
   rm -rf .next

   # Reinstall dependencies
   rm -rf node_modules && pnpm install
   ```

#### Logs and Debugging

- **Development**: Check browser console and terminal output
- **Production**: Monitor application logs
- **Docker**: Use `docker logs <container-id>` to view logs

## Security Checklist

- [ ] AWS credentials are properly secured
- [ ] S3 bucket has appropriate permissions
- [ ] CORS is configured correctly
- [ ] Environment variables are not committed to version control
- [ ] Production uses HTTPS
- [ ] Encryption password is changed from default

## Next Steps

After successful setup:

1. **Customize Configuration**: Adjust encryption settings, UI branding
2. **Add Authentication**: Implement user authentication if needed
3. **Database Integration**: Replace in-memory storage with a database
4. **Monitoring**: Add logging and monitoring
5. **Backup Strategy**: Implement regular backups of S3 data

## Support

For issues and questions:
- Check the troubleshooting section
- Review application logs
- Verify all prerequisites are met
- Ensure environment variables are correctly set
