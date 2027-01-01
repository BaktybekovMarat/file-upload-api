## Testing the API

Make sure the server is running and the test files exist in your current directory.

### 1. Single File Upload

```bash
curl -i -X POST -F "file=@photo.jpg" http://localhost:3000/api/upload/single
```

Expected: `201 Created`

### 2. Multiple Files Upload

```bash
curl -i -X POST -F "files=@photo.jpg" -F "files=@document.pdf" http://localhost:3000/api/upload/multiple
```

Expected: `201 Created`

### 3. Upload Multiple Fields

```bash
curl -i -X POST -F "avatar=@photo.jpg" -F "documents=@document.pdf" http://localhost:3000/api/upload/fields
```

Expected: `201 Created`

### 4. List Uploaded Files

```bash
curl -i http://localhost:3000/api/upload/files
```

Expected: `200 OK`

### 5. Get Uploaded File

Replace `filename.jpg` with the generated filename.

```bash
curl -i http://localhost:3000/api/upload/file/filename.jpg
```

Expected: `200 OK`

### 6. Delete Uploaded File

```bash
curl -i -X DELETE http://localhost:3000/api/upload/file/filename.jpg
```

Expected: `200 OK`

### 7. File Not Found

```bash
curl -i http://localhost:3000/api/upload/file/nonexistent.jpg
```

Expected: `404 Not Found`

### 8. Missing File

```bash
curl -i -X POST http://localhost:3000/api/upload/single
```

Expected: `400 Bad Request`

### 9. Invalid File Type

```bash
curl -i -X POST -F "file=@program.exe" http://localhost:3000/api/upload/single
```

Expected: `400 Bad Request`

### 10. Invalid File Extension

```bash
curl -i -X POST -F "file=@photo.exe;type=image/jpeg" http://localhost:3000/api/upload/single
```

Expected: `400 Bad Request`

### 11. File Size Limit

Use a file larger than `MAX_FILE_SIZE_BYTES`.

```bash
curl -i -X POST -F "file=@large.jpg" http://localhost:3000/api/upload/single
```

Expected: `413 Payload Too Large`

### 12. Path Traversal Protection

```bash
curl -i -X DELETE http://localhost:3000/api/upload/file/..%2Foutside.jpg
```

Expected: `400 Bad Request`

### 13. Security Headers

```bash
curl -I http://localhost:3000/api/upload/files
```

Expected header: `X-Content-Type-Options: nosniff`

### 14. Rate Limiting

Run this test with a fresh rate-limit window.

```bash
for i in {1..11}; do
  curl -s -o /dev/null -w "%{http_code}\n" \
    -X POST -F "file=@photo.jpg" \
    http://localhost:3000/api/upload/single
done
```

Expected: the first 20 requests return `201`, and the 11th returns `429 Too Many Requests`.