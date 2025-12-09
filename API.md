# API Documentation

REST API documentation for the SVG Design Manager backend.

**Base URL**: `http://localhost:3001/api`

---

## Table of Contents

- [Upload SVG](#post-apide signsupload)
- [List All Designs](#get-apidesigns)
- [Get Single Design](#get-apidesignsid)
- [Health Check](#get-apihealth)
- [Error Responses](#error-responses)
- [Data Models](#data-models)

---

## POST /api/designs/upload

Upload an SVG file for processing.

### Request

**Content-Type**: `multipart/form-data`

**Body Parameters**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `file` | File | Yes | SVG file to upload (max 5MB) |

**File Validation**:
- Extension: Must be `.svg`
- MIME Type: `image/svg+xml`, `application/svg+xml`, or `text/xml`
- Size: Maximum 5MB (5242880 bytes)

### Response

**Success (200 OK)**:
```json
{
  "success": true,
  "data": {
    "design": {
      "_id": "6936d3c8699fc9bd687f3bdc",
      "filename": "1765200840215-example-a-valid.svg",
      "status": "pending",
      "items": [],
      "itemsCount": 0,
      "issues": [],
      "rawSvgPath": "uploads/1765200840215-example-a-valid.svg",
      "createdAt": "2025-12-08T13:34:00.219Z",
      "updatedAt": "2025-12-08T13:34:00.219Z",
      "__v": 0
    },
    "message": "File uploaded successfully. Processing will begin shortly."
  }
}
```

**Error (400 Bad Request)** - Invalid file type:
```json
{
  "success": false,
  "error": "Only SVG files are allowed"
}
```

**Error (400 Bad Request)** - File too large:
```json
{
  "success": false,
  "error": "File too large"
}
```

**Error (400 Bad Request)** - No file provided:
```json
{
  "success": false,
  "error": "No file uploaded"
}
```

### Notes

- File is immediately saved to `uploads/` directory
- Design document created with `status: "pending"`
- Processing begins asynchronously after upload
- Status will change to `"processing"` → `"completed"` or `"failed"`
- Original filename is prefixed with timestamp to avoid collisions

### Example

```bash
curl -X POST http://localhost:3001/api/designs/upload \
  -F "file=@test-svgs/example-a-valid.svg"
```

---

## GET /api/designs

Retrieve all uploaded designs.

### Request

**Parameters**: None

### Response

**Success (200 OK)**:
```json
{
  "success": true,
  "data": {
    "designs": [
      {
        "_id": "6936d3c8699fc9bd687f3bdc",
        "filename": "1765200840215-example-a-valid.svg",
        "status": "completed",
        "items": [
          {
            "x": 100,
            "y": 50,
            "width": 300,
            "height": 200,
            "fill": "#3B82F6",
            "isOutOfBounds": false
          },
          {
            "x": 500,
            "y": 100,
            "width": 250,
            "height": 150,
            "fill": "#10B981",
            "isOutOfBounds": false
          },
          {
            "x": 850,
            "y": 75,
            "width": 200,
            "height": 250,
            "fill": "#F59E0B",
            "isOutOfBounds": false
          }
        ],
        "itemsCount": 3,
        "issues": [],
        "rawSvgPath": "uploads/1765200840215-example-a-valid.svg",
        "createdAt": "2025-12-08T13:34:00.219Z",
        "updatedAt": "2025-12-08T13:34:00.234Z",
        "__v": 1,
        "coverageRatio": 0.3072916666666667,
        "svgHeight": 400,
        "svgWidth": 1200
      }
    ],
    "total": 1
  }
}
```

### Notes

- Returns all designs sorted by creation date (newest first)
- Includes full design data including processed rectangles
- Empty array if no designs exist

### Example

```bash
curl http://localhost:3001/api/designs | jq '.'
```

---

## GET /api/designs/:id

Retrieve a single design by ID.

### Request

**URL Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | String | Yes | MongoDB ObjectId of the design |

### Response

**Success (200 OK)**:
```json
{
  "success": true,
  "data": {
    "design": {
      "_id": "6936d3c8699fc9bd687f3bdc",
      "filename": "1765200840215-example-a-valid.svg",
      "status": "completed",
      "items": [
        {
          "x": 100,
          "y": 50,
          "width": 300,
          "height": 200,
          "fill": "#3B82F6",
          "isOutOfBounds": false
        }
      ],
      "itemsCount": 3,
      "issues": [],
      "rawSvgPath": "uploads/1765200840215-example-a-valid.svg",
      "createdAt": "2025-12-08T13:34:00.219Z",
      "updatedAt": "2025-12-08T13:34:00.234Z",
      "__v": 1,
      "coverageRatio": 0.3072916666666667,
      "svgHeight": 400,
      "svgWidth": 1200
    }
  }
}
```

**Error (404 Not Found)**:
```json
{
  "success": false,
  "error": "Design not found"
}
```

**Error (400 Bad Request)** - Invalid ID format:
```json
{
  "success": false,
  "error": "Invalid design ID format"
}
```

### Notes

- Returns full design data including all rectangles
- Use this endpoint to get details for canvas rendering
- 404 if design doesn't exist or ID is invalid

### Example

```bash
curl http://localhost:3001/api/designs/6936d3c8699fc9bd687f3bdc | jq '.'
```

---

## GET /api/health

Health check endpoint.

### Request

**Parameters**: None

### Response

**Success (200 OK)**:
```json
{
  "status": "ok",
  "database": "connected",
  "timestamp": "2025-12-08T13:34:00.219Z"
}
```

**Error (503 Service Unavailable)** - Database disconnected:
```json
{
  "status": "error",
  "database": "disconnected",
  "timestamp": "2025-12-08T13:34:00.219Z"
}
```

### Notes

- Use this to verify server and database connectivity
- Returns 200 when healthy, 503 when database is down

### Example

```bash
curl http://localhost:3001/api/health
```

---

## Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "error": "Error message description",
  "stack": "Error stack trace (development only)"
}
```

### Common HTTP Status Codes

| Code | Meaning | Common Causes |
|------|---------|---------------|
| 200 | OK | Request successful |
| 400 | Bad Request | Invalid file, missing parameters, validation error |
| 404 | Not Found | Design ID doesn't exist |
| 500 | Internal Server Error | Server or database error, processing failure |
| 503 | Service Unavailable | Database disconnected |

---

## Data Models

### Design

Complete design document structure:

```typescript
{
  _id: ObjectId,                    // MongoDB document ID
  filename: string,                 // Original filename with timestamp prefix
  status: 'pending' | 'processing' | 'completed' | 'failed',
  svgWidth?: number,                // SVG root width attribute
  svgHeight?: number,               // SVG root height attribute
  items: RectangleItem[],           // Array of parsed rectangles
  itemsCount: number,               // Number of rectangles
  coverageRatio?: number,           // Total area / canvas area (0-1)
  issues: Issue[],                  // Detected issues
  rawSvgPath: string,               // Path to uploaded file
  createdAt: Date,                  // Document creation timestamp
  updatedAt: Date,                  // Last update timestamp
  __v: number                       // MongoDB version key
}
```

### RectangleItem

Individual rectangle structure:

```typescript
{
  x: number,                        // X coordinate (top-left)
  y: number,                        // Y coordinate (top-left)
  width: number,                    // Rectangle width
  height: number,                   // Rectangle height
  fill: string,                     // Fill color (hex, rgb, or named)
  isOutOfBounds: boolean            // True if extends beyond canvas
}
```

### Issue Types

```typescript
type Issue = 'EMPTY' | 'OUT_OF_BOUNDS';
```

**Issue Detection**:
- `EMPTY`: No `<rect>` elements found in SVG
- `OUT_OF_BOUNDS`: One or more rectangles have `x + width > svgWidth` OR `y + height > svgHeight`

### Status Values

```typescript
type Status = 'pending' | 'processing' | 'completed' | 'failed';
```

**Status Flow**:
1. `pending`: File uploaded, waiting for processing
2. `processing`: SVG parsing in progress
3. `completed`: Successfully processed, data available
4. `failed`: Processing failed (malformed XML, missing dimensions, etc.)

---

## Processing Details

### Coverage Ratio Calculation

```typescript
canvasArea = svgWidth × svgHeight
totalRectangleArea = sum(rect.width × rect.height for all rectangles)
coverageRatio = totalRectangleArea / canvasArea
```

**Example**:
- Canvas: 1200×400 = 480,000 sq px
- Rectangles: 60,000 + 37,500 + 50,000 = 147,500 sq px
- Coverage: 147,500 / 480,000 = **0.3073** (30.73%)

### Out of Bounds Detection

For each rectangle:
```typescript
isOutOfBounds = (x + width > svgWidth) || (y + height > svgHeight)
```

**Example**:
- Canvas width: 800px
- Rectangle: x=700, width=150
- Check: 700 + 150 = 850 > 800 → **OUT_OF_BOUNDS**

---

## Rate Limiting

Currently not implemented. Consider adding rate limiting for production use.

## Authentication

Currently not implemented. API is open for development. Add authentication for production.

## CORS

CORS is enabled for all origins in development. Configure for specific origins in production.

---

## Additional Notes

### File Storage

- Uploaded files stored in `packages/server/uploads/`
- Filename format: `{timestamp}-{originalname}.svg`
- Files are NOT deleted when design is deleted from database
- Consider adding cleanup job for orphaned files

### Database Indexes

Recommended indexes for performance:
- `{ filename: 1 }` - For filename searches
- `{ status: 1 }` - For status filtering
- `{ createdAt: -1 }` - For sorted listings (already used)

### Async Processing

- Processing happens synchronously after upload (blocking)
- For better performance, consider queue-based processing (Bull, BullMQ)
- Current implementation sufficient for assignment scope

---

**Last Updated**: 2025-12-08
**API Version**: 1.0.0
