# API Documentation

This document describes all available API endpoints for the PDF Protection System, including request/response formats, error handling, and usage examples.

## Base URL

All API endpoints are prefixed with `/api`. For local development:
```
http://localhost:3000/api
```

## Authentication

Currently, no authentication is required for API endpoints. All endpoints are publicly accessible.

## Common Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

## Endpoints

### 1. Upload PDF

**POST** `/api/upload`

Upload and encrypt a PDF file, then store it in AWS S3.

#### Request

- **Content-Type**: `multipart/form-data`
- **Body**:
  - `file`: PDF file (required)

#### Response

```json
{
  "success": true,
  "fileId": "unique-file-identifier",
  "s3Key": "s3-object-key",
  "originalName": "document.pdf",
  "size": 12345,
  "uploadedAt": "2024-01-01T00:00:00.000Z"
}
```

#### Example

```bash
curl -X POST http://localhost:3000/api/upload \
  -F "file=@/path/to/document.pdf"
```

#### Error Responses

- `400 Bad Request`: No file provided or invalid file type
- `500 Internal Server Error`: Upload or encryption failed

---

### 2. List PDFs

**GET** `/api/files`

Retrieve a list of all uploaded PDF files.

#### Request

No parameters required.

#### Response

```json
{
  "files": [
    {
      "fileId": "unique-file-identifier",
      "s3Key": "s3-object-key",
      "originalName": "document.pdf",
      "size": 12345,
      "uploadedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### Example

```bash
curl http://localhost:3000/api/files
```

#### Error Responses

- `500 Internal Server Error`: Failed to retrieve files

---

### 3. Preview PDF

**GET** `/api/preview?key={s3Key}`

Download and decrypt a PDF for preview in the browser.

#### Request

- **Query Parameters**:
  - `key`: S3 object key (required)

#### Response

- **Content-Type**: `application/pdf`
- **Content-Disposition**: `inline`
- **Body**: Decrypted PDF file content

#### Example

```bash
curl "http://localhost:3000/api/preview?key=protected/pdfs/uuid.pdf" \
  -o preview.pdf
```

#### Error Responses

- `400 Bad Request`: Missing key parameter
- `404 Not Found`: PDF not found in S3
- `500 Internal Server Error`: Decryption failed

---

### 4. Encrypt PDF (Download Only)

**POST** `/api/encrypt`

Encrypt a PDF file and return it as a downloadable file (does not store in S3).

#### Request

- **Content-Type**: `multipart/form-data`
- **Body**:
  - `file`: PDF file (required)

#### Response

- **Content-Type**: `application/pdf`
- **Content-Disposition**: `attachment; filename="encrypted-{original-name}"`
- **Body**: Encrypted PDF file content

#### Example

```bash
curl -X POST http://localhost:3000/api/encrypt \
  -F "file=@/path/to/document.pdf" \
  -o encrypted-document.pdf
```

#### Error Responses

- `400 Bad Request`: No file provided or invalid file type
- `500 Internal Server Error`: Encryption failed

---

## Data Types

### UploadedPDF

```typescript
interface UploadedPDF {
  fileId: string;        // Unique identifier for the file
  s3Key: string;         // S3 object key
  originalName: string;  // Original filename
  size: number;          // File size in bytes
  uploadedAt: string;    // ISO timestamp
}
```

### File Upload Constraints

- **Maximum File Size**: Not explicitly limited (depends on AWS S3 settings)
- **Supported Formats**: PDF only (`application/pdf`)
- **Encryption**: AES-256 with password protection
- **Storage**: AWS S3 with unique object keys

## Error Codes

| Code | Description |
|------|-------------|
| `NO_FILE` | No file provided in request |
| `INVALID_TYPE` | File is not a PDF |
| `UPLOAD_FAILED` | Failed to upload to S3 |
| `ENCRYPTION_FAILED` | PDF encryption failed |
| `DECRYPTION_FAILED` | PDF decryption failed |
| `S3_ERROR` | AWS S3 operation failed |
| `NOT_FOUND` | Requested resource not found |

## Rate Limiting

Currently, no rate limiting is implemented. Consider implementing appropriate rate limiting in production environments.

## Security Considerations

1. **File Validation**: Only PDF files are accepted
2. **Temporary Files**: All processing happens in memory with temporary file cleanup
3. **S3 Security**: Files are stored encrypted in private S3 buckets
4. **CORS**: Preview endpoint supports cross-origin requests for web usage

## Implementation Details

### Encryption Process

1. **File Reception**: PDF uploaded via multipart form data
2. **Buffer Conversion**: File converted to Buffer for processing
3. **qpdf Encryption**: Uses qpdf command-line tool with AES-256
4. **S3 Storage**: Encrypted file uploaded to AWS S3
5. **Metadata Storage**: File information stored in memory (use database in production)

### Decryption Process (Preview)

1. **S3 Download**: Encrypted file downloaded from S3
2. **qpdf Decryption**: File decrypted using stored password
3. **Stream Response**: Decrypted content streamed to browser
4. **Cleanup**: No files stored locally during process

## Testing

### Manual Testing

1. **Upload Test**:
   ```bash
   curl -X POST http://localhost:3000/api/upload \
     -F "file=@test.pdf"
   ```

2. **List Files**:
   ```bash
   curl http://localhost:3000/api/files
   ```

3. **Preview Test**:
   ```bash
   curl "http://localhost:3000/api/preview?key=your-s3-key" \
     -o output.pdf
   ```

### Automated Testing

Consider implementing unit tests for:
- File upload validation
- Encryption/decryption processes
- S3 operations
- Error handling

## Monitoring

### Metrics to Track

- Number of uploads per day/hour
- Average file sizes
- Error rates by endpoint
- S3 storage usage
- Response times

### Logging

Application logs include:
- File upload attempts
- Encryption/decryption operations
- S3 operations
- Error details with stack traces

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Database integration for metadata storage
- [ ] File retention policies
- [ ] Batch upload support
- [ ] PDF metadata extraction
- [ ] Watermarking capabilities
- [ ] Audit logging
