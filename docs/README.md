# PDF Protection System

A secure web application for uploading, encrypting, and previewing PDF documents with automatic password protection and AWS S3 cloud storage.

## Features

- **PDF Upload & Encryption**: Upload PDF files and automatically encrypt them with password protection
- **AWS S3 Storage**: Secure cloud storage for encrypted PDF documents
- **Secure Preview**: Preview encrypted PDFs in the browser without downloading
- **Modern UI**: Clean, responsive interface built with Next.js and Tailwind CSS
- **Docker Support**: Containerized deployment with Docker

## Architecture

The system consists of:

- **Frontend**: Next.js 15 with React 19, TypeScript, and Tailwind CSS
- **Backend**: Next.js API routes with serverless functions
- **Encryption**: qpdf command-line tool for PDF encryption/decryption
- **Storage**: AWS S3 for encrypted PDF storage
- **UI Components**: Shadcn/ui component library

## Security Features

- **Password Protection**: All PDFs are encrypted with AES-256 encryption
- **Temporary File Handling**: Files are processed in memory and temporary files are cleaned up
- **No Plain Text Storage**: PDFs are never stored unencrypted
- **Browser-Only Decryption**: PDFs are decrypted client-side for preview only

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui, Radix UI
- **PDF Processing**: qpdf
- **Cloud Storage**: AWS S3
- **Package Manager**: pnpm

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── encrypt/       # PDF encryption endpoint
│   │   ├── files/         # List all PDFs
│   │   ├── preview/       # PDF preview endpoint
│   │   └── upload/        # PDF upload endpoint
│   ├── preview/[fileId]/  # Preview page
│   └── page.tsx           # Main dashboard
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   └── pdf-*.tsx         # PDF-specific components
├── lib/                  # Utility libraries
│   ├── aws-config.ts     # AWS S3 configuration
│   ├── qpdf-utils.ts     # PDF encryption/decryption
│   ├── s3-utils.ts       # S3 upload/download utilities
│   └── pdf-storage.ts    # PDF metadata storage
└── types/               # TypeScript type definitions
```

## Quick Start

1. **Prerequisites**:
   - Node.js 18+
   - AWS account with S3 bucket
   - qpdf installed on system

2. **Environment Setup**:
   ```bash
   cp .env.example .env.local
   # Configure AWS credentials and S3 bucket
   ```

3. **Install Dependencies**:
   ```bash
   pnpm install
   ```

4. **Run Development Server**:
   ```bash
   pnpm dev
   ```

5. **Build for Production**:
   ```bash
   pnpm build
   pnpm start
   ```

## Docker Deployment

The application includes Docker support for easy deployment:

```bash
# Build Docker image
pnpm docker:build

# Run container
pnpm docker:run

# Access at http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload` | Upload and encrypt PDF |
| GET | `/api/files` | List all uploaded PDFs |
| GET | `/api/preview?key={s3Key}` | Preview encrypted PDF |
| POST | `/api/encrypt` | Encrypt PDF (download only) |

## Development

### Adding New Features

1. **Components**: Add new UI components to `components/`
2. **API Routes**: Create new endpoints in `app/api/`
3. **Utilities**: Add helper functions to `lib/`
4. **Types**: Define TypeScript types in `types/`

### Code Style

- Follow Airbnb style guide
- Use TypeScript for type safety
- Components use PascalCase naming
- Prefer named exports for components

### Testing

```bash
# Run linting
pnpm lint
```

## Security Considerations

- **Encryption Password**: Currently hardcoded (should be environment variable)
- **AWS Credentials**: Must be properly secured in production
- **CORS**: Configure appropriate CORS policies
- **Rate Limiting**: Consider implementing rate limiting for API endpoints
- **Input Validation**: Validate all file uploads and inputs

## Troubleshooting

### Common Issues

1. **qpdf not found**: Install qpdf system package
2. **AWS credentials error**: Check environment variables
3. **S3 upload failed**: Verify bucket permissions and region
4. **Preview not working**: Check S3 bucket CORS configuration

### Logs

Application logs are written to the console. Check the terminal output for debugging information.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is private and not licensed for public use.
