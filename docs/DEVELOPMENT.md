# Development Guide

This guide covers the development workflow, code structure, and best practices for contributing to the PDF Protection System.

## Development Environment

### Prerequisites

- **Node.js**: 18+ (LTS recommended)
- **Package Manager**: pnpm
- **Code Editor**: VS Code (recommended)
- **Git**: For version control

### Initial Setup

1. **Clone Repository**:
   ```bash
   git clone <repository-url>
   cd pdf-protection-system
   ```

2. **Install Dependencies**:
   ```bash
   pnpm install
   ```

3. **Environment Configuration**:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your AWS credentials
   ```

4. **Start Development Server**:
   ```bash
   pnpm dev
   ```

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── encrypt/       # PDF encryption
│   │   ├── files/         # List PDFs
│   │   ├── preview/       # PDF preview
│   │   └── upload/        # PDF upload
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── preview/[fileId]/  # Preview page
├── components/            # React components
│   ├── pdf-list.tsx      # PDF list component
│   ├── pdf-uploader.tsx  # Upload component
│   ├── pdf-viewer.tsx    # Preview component
│   ├── theme-provider.tsx # Theme provider
│   └── ui/               # Shadcn/ui components
├── hooks/                # Custom React hooks
├── lib/                  # Utility libraries
│   ├── aws-config.ts     # AWS configuration
│   ├── pdf-storage.ts    # PDF metadata storage
│   ├── qpdf-utils.ts     # PDF processing utilities
│   ├── s3-utils.ts       # S3 operations
│   └── utils.ts          # General utilities
├── styles/               # Additional styles
├── types/                # TypeScript definitions
└── docs/                 # Documentation
```

## Development Workflow

### Code Style

The project follows these conventions:

- **TypeScript**: Strict type checking enabled
- **ESLint**: Airbnb style guide configuration
- **Prettier**: Code formatting
- **Component Naming**: PascalCase for React components
- **File Extensions**: `.tsx` for React components, `.ts` for utilities

### Adding New Features

1. **Plan the Feature**: Consider user experience and technical requirements

2. **Create Components**:
   ```typescript
   // components/NewFeature.tsx
   import { FC } from 'react'

   interface NewFeatureProps {
     // Define props
   }

   export const NewFeature: FC<NewFeatureProps> = ({ /* props */ }) => {
     return (
       <div>
         {/* Component implementation */}
       </div>
     )
   }
   ```

3. **Add API Endpoints** (if needed):
   ```typescript
   // app/api/new-feature/route.ts
   import { NextRequest, NextResponse } from 'next/server'

   export async function GET(request: NextRequest) {
     // Implementation
   }
   ```

4. **Update Types**:
   ```typescript
   // types/new-feature.ts
   export interface NewFeatureData {
     // Type definitions
   }
   ```

### Testing Changes

1. **Manual Testing**:
   - Test all user interactions
   - Verify error handling
   - Check responsive design
   - Test with different file sizes/types

2. **API Testing**:
   ```bash
   # Test upload
   curl -X POST http://localhost:3000/api/upload \
     -F "file=@test.pdf"

   # Test file listing
   curl http://localhost:3000/api/files
   ```

3. **Browser Testing**:
   - Test in different browsers
   - Check console for errors
   - Verify network requests

## Component Development

### UI Components

Components are built using:
- **Shadcn/ui**: Pre-built accessible components
- **Tailwind CSS**: Utility-first styling
- **Radix UI**: Headless UI primitives

Example component structure:
```typescript
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface Props {
  title: string
  onAction: () => void
}

export const ExampleCard: FC<Props> = ({ title, onAction }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Button onClick={onAction}>Action</Button>
      </CardContent>
    </Card>
  )
}
```

### Custom Hooks

Create reusable logic with custom hooks:

```typescript
// hooks/usePdfUpload.ts
import { useState } from 'react'

export const usePdfUpload = () => {
  const [uploading, setUploading] = useState(false)

  const uploadFile = async (file: File) => {
    setUploading(true)
    try {
      // Upload logic
    } finally {
      setUploading(false)
    }
  }

  return { uploading, uploadFile }
}
```

## API Development

### Creating New Endpoints

1. **Create Route File**:
   ```
   app/api/new-endpoint/route.ts
   ```

2. **Implement Handler**:
   ```typescript
   import { NextRequest, NextResponse } from 'next/server'

   export async function POST(request: NextRequest) {
     try {
       const body = await request.json()
       // Process request
       return NextResponse.json({ success: true })
     } catch (error) {
       return NextResponse.json(
         { error: 'Internal server error' },
         { status: 500 }
       )
     }
   }
   ```

3. **Add Error Handling**:
   ```typescript
   export async function GET(request: NextRequest) {
     try {
       // Implementation
     } catch (error) {
       console.error('API Error:', error)
       return NextResponse.json(
         { error: 'Something went wrong' },
         { status: 500 }
       )
     }
   }
   ```

### Validation

Use proper input validation:
```typescript
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email()
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = schema.parse(body)
    // Use validatedData
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }
    // Handle other errors
  }
}
```

## Database Integration

Currently uses in-memory storage. For production:

### Recommended Databases

- **PostgreSQL**: With Prisma ORM
- **MongoDB**: With Mongoose
- **SQLite**: For simple deployments

### Adding Database Support

1. **Install Dependencies**:
   ```bash
   pnpm add prisma @prisma/client
   pnpm add -D @types/node
   ```

2. **Initialize Prisma**:
   ```bash
   npx prisma init
   ```

3. **Update Schema**:
   ```prisma
   model PDF {
     id        String   @id @default(cuid())
     fileId    String   @unique
     s3Key     String
     originalName String
     size      Int
     uploadedAt DateTime @default(now())
   }
   ```

## Performance Optimization

### Code Splitting

Next.js automatically handles code splitting, but you can optimize further:

```typescript
// Use dynamic imports for heavy components
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <div>Loading...</div>
})
```

### Image Optimization

```typescript
import Image from 'next/image'

export const OptimizedImage = () => {
  return (
    <Image
      src="/placeholder.svg"
      alt="Description"
      width={500}
      height={300}
      priority // For above-the-fold images
    />
  )
}
```

### Bundle Analysis

```bash
# Analyze bundle size
pnpm build --analyze
```

## Debugging

### Development Tools

1. **React DevTools**: Browser extension for debugging
2. **VS Code Debugger**: Configure for Node.js debugging
3. **Console Logging**: Use `console.log` for quick debugging

### Common Issues

1. **TypeScript Errors**:
   ```bash
   # Check types
   pnpm build
   ```

2. **Import Errors**:
   - Verify file paths
   - Check for missing dependencies
   - Ensure proper TypeScript configuration

3. **Runtime Errors**:
   - Check browser console
   - Verify environment variables
   - Test API endpoints manually

### Debug Configuration

Add debug logging:
```typescript
// lib/debug.ts
export const debugLog = (message: string, data?: any) => {
  if (process.env.NODE_ENV === 'development') {
    console.log(`[DEBUG] ${message}`, data)
  }
}
```

## Deployment Preparation

Before deploying:

1. **Environment Variables**: Ensure all required env vars are set
2. **Build Test**: `pnpm build` should succeed
3. **Type Check**: No TypeScript errors
4. **Lint**: No ESLint warnings/errors
5. **Test**: Manual testing of all features

### Production Checklist

- [ ] Environment variables configured
- [ ] AWS S3 bucket accessible
- [ ] qpdf installed (or available in Docker)
- [ ] SSL certificate (for HTTPS)
- [ ] Domain configured
- [ ] Monitoring set up
- [ ] Backups configured

## Contributing

### Git Workflow

1. **Create Feature Branch**:
   ```bash
   git checkout -b feature/new-feature
   ```

2. **Make Changes**: Follow code style guidelines

3. **Commit Changes**:
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```

4. **Push and PR**:
   ```bash
   git push origin feature/new-feature
   # Create pull request
   ```

### Commit Message Format

Use conventional commits:
```
feat: add new upload progress indicator
fix: resolve PDF preview caching issue
docs: update API documentation
refactor: optimize S3 upload logic
```

## Resources

### Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Shadcn/ui](https://ui.shadcn.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Tools
- [React DevTools](https://react.dev/learn/react-developer-tools)
- [ESLint](https://eslint.org/)
- [Prettier](https://prettier.io/)

### Community
- [Next.js GitHub](https://github.com/vercel/next.js)
- [React Discord](https://discord.gg/reactiflux)
- [Tailwind CSS Discord](https://discord.gg/tailwindcss)

## Getting Help

1. **Check Documentation**: Review this guide and other docs
2. **Search Issues**: Check existing GitHub issues
3. **Debug Steps**: Follow troubleshooting steps
4. **Ask Questions**: Create GitHub issue for bugs/feature requests

Remember: The development process is iterative. Start small, test frequently, and build incrementally!
