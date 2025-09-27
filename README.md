# PDF Protection System

A secure web application for uploading, encrypting, and previewing PDF documents with automatic password protection and AWS S3 cloud storage.

![PDF Protection System](https://img.shields.io/badge/Next.js-15-black) ![React](https://img.shields.io/badge/React-19-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38B2AC) ![AWS S3](https://img.shields.io/badge/AWS-S3-orange)

## ✨ Features

- **🔐 PDF Upload & Encryption**: Upload PDF files and automatically encrypt them with password protection
- **☁️ AWS S3 Storage**: Secure cloud storage for encrypted PDF documents
- **👁️ Secure Preview**: Preview encrypted PDFs in the browser without downloading
- **🎨 Modern UI**: Clean, responsive interface built with Next.js and Tailwind CSS
- **🐳 Docker Support**: Containerized deployment with multi-stage builds
- **⚡ High Performance**: Optimized for fast uploads and secure processing

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- AWS account with S3 bucket
- qpdf installed on system

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pdf-protection-system
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your AWS credentials
   ```

4. **Start development server**
   ```bash
   pnpm dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)**

## 🐳 Docker Deployment

```bash
# Build and run with Docker
pnpm docker:build
pnpm docker:run

# Access at http://localhost:3000
```

## 📚 Documentation

Detailed documentation is available in the [`docs/`](docs/) folder:

- **[Setup Guide](docs/SETUP.md)** - Installation and configuration
- **[API Documentation](docs/API.md)** - Complete API reference
- **[Docker Guide](docs/DOCKER.md)** - Containerization and deployment
- **[Development Guide](docs/DEVELOPMENT.md)** - Contributing and development workflow

## 🛠 Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui, Radix UI
- **Cloud Storage**: AWS S3
- **PDF Processing**: qpdf
- **Deployment**: Docker

## 🔧 Available Scripts

```bash
# Development
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint

# Docker
pnpm docker:build # Build Docker image
pnpm docker:run   # Run container
pnpm docker:stop  # Stop container
pnpm docker:clean # Remove container and image
```

## 🎯 Use Cases

- **Business Document Security** - Protect sensitive business documents
- **Legal Document Management** - Secure legal file sharing
- **Healthcare Records** - HIPAA-compliant document handling
- **Educational Materials** - Secure academic content distribution
- **Government Documents** - Classified information protection

## 🔒 Security Features

- AES-256 PDF encryption with password protection
- Secure temporary file handling with automatic cleanup
- AWS S3 private bucket storage
- Browser-only decryption for preview functionality
- Input validation and sanitization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is private and not licensed for public use.

## 🆘 Support

For support and questions:
- Check the [documentation](docs/) for detailed guides
- Review the [API documentation](docs/API.md) for endpoint details
- Follow the [setup guide](docs/SETUP.md) for installation help
- Use the [development guide](docs/DEVELOPMENT.md) for contributing

---

**Made with ❤️ for secure document management**
