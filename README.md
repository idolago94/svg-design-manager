# SVG Design Manager

A full-stack application for uploading, processing, and visualizing SVG files with rectangle validation and interactive canvas preview.

## 🏗️ Project Structure

```
svg-design-manager/
├── packages/
│   ├── client/          # React + TypeScript frontend (Vite)
│   ├── server/          # Express + TypeScript backend
│   └── shared/          # Shared TypeScript types
├── docker-compose.yml   # MongoDB setup
└── package.json         # Monorepo root configuration
```

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express
- **Database**: MongoDB with Mongoose
- **File Upload**: Multer
- **SVG Parsing**: fast-xml-parser

### Frontend
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS
- **Canvas**: HTML5 Canvas API

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Docker and Docker Compose (for MongoDB)

## 🚀 Getting Started

### 1. Clone and Install

```bash
cd /Users/idolago/Documents/workspace/svg-design-manager
npm install
```

### 2. Setup MongoDB

Start MongoDB using Docker Compose:

```bash
docker-compose up -d
```

Verify MongoDB is running:
```bash
docker ps
```

### 3. Configure Environment Variables

#### Backend
```bash
cd packages/server
cp .env.example .env
```

Edit `.env` if needed:
```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/svg-designs
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880
NODE_ENV=development
```

#### Frontend
```bash
cd packages/client
cp .env.example .env
```

The default configuration should work:
```env
VITE_API_URL=http://localhost:3001/api
```

### 4. Create Uploads Directory

```bash
mkdir -p packages/server/uploads
```

### 5. Build Shared Package

```bash
cd packages/shared
npm run build
cd ../..
```

### 6. Start Development Servers

From the root directory:

```bash
# Start both frontend and backend
npm run dev

# Or start them separately:
npm run dev:server  # Backend on http://localhost:3001
npm run dev:client  # Frontend on http://localhost:5173
```

## 📁 Workspace Commands

### Root Level
```bash
npm run dev           # Run both client and server
npm run build         # Build all packages
npm run lint          # Lint all packages
npm run type-check    # Type check all packages
```

### Individual Packages
```bash
npm run dev:server    # Run server only
npm run dev:client    # Run client only
npm run build:server  # Build server only
npm run build:client  # Build client only
```

## 🧪 Testing the Application

### Test SVG Files

The project includes three test cases:

**Example A - Valid SVG** (save as `test-valid.svg`):
```xml
<svg width="1200" height="400" xmlns="http://www.w3.org/2000/svg">
  <rect x="50" y="80" width="300" height="120" fill="#FF0000" />
  <rect x="400" y="100" width="500" height="200" fill="#00FF00" />
  <rect x="950" y="50" width="200" height="300" fill="#0000FF" />
</svg>
```

**Example B - Out of Bounds** (save as `test-bounds.svg`):
```xml
<svg width="800" height="400" xmlns="http://www.w3.org/2000/svg">
  <rect x="50" y="50" width="200" height="200" fill="#FFAA00" />
  <rect x="700" y="100" width="200" height="250" fill="#FF0000" />
</svg>
```

**Example C - Empty** (save as `test-empty.svg`):
```xml
<svg width="600" height="300" xmlns="http://www.w3.org/2000/svg"></svg>
```

## 🔌 API Endpoints

### Upload SVG
```http
POST /api/designs/upload
Content-Type: multipart/form-data

Body: file (SVG file)
```

### List All Designs
```http
GET /api/designs
```

### Get Single Design
```http
GET /api/designs/:id
```

## 🗄️ Database Schema

### Design Collection
```typescript
{
  _id: ObjectId,
  filename: string,
  status: 'pending' | 'processing' | 'completed' | 'failed',
  svgWidth: number,
  svgHeight: number,
  items: [{
    x: number,
    y: number,
    width: number,
    height: number,
    fill: string,
    isOutOfBounds: boolean
  }],
  itemsCount: number,
  coverageRatio: number,
  issues: ['EMPTY' | 'OUT_OF_BOUNDS'],
  rawSvgPath: string,
  createdAt: Date,
  updatedAt: Date
}
```

## 🎨 Features

- ✅ SVG file upload with validation
- ✅ Automatic SVG parsing and rectangle extraction
- ✅ Issue detection (EMPTY, OUT_OF_BOUNDS)
- ✅ Coverage ratio calculation
- ✅ Interactive canvas preview with proper scaling
- ✅ Rectangle hover/click for detailed information
- ✅ Visual highlighting of out-of-bounds rectangles
- ✅ Responsive design list view
- ✅ Detailed design metadata display

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
docker ps

# View MongoDB logs
docker logs svg-manager-mongo

# Restart MongoDB
docker-compose restart
```

### Port Already in Use
```bash
# Backend (3001)
lsof -ti:3001 | xargs kill -9

# Frontend (5173)
lsof -ti:5173 | xargs kill -9
```

### Module Not Found Errors
```bash
# Clean install
rm -rf node_modules packages/*/node_modules
npm install

# Rebuild shared package
cd packages/shared && npm run build
```

## 📦 Build for Production

```bash
# Build all packages
npm run build

# Start production server
cd packages/server
npm start
```

## 🧹 Clean Up

```bash
# Stop MongoDB
docker-compose down

# Remove MongoDB data (warning: deletes all data)
docker-compose down -v
```

## 📝 Development Notes

- The monorepo uses npm workspaces for package management
- The shared package must be built before running client/server in development
- File uploads are stored in `packages/server/uploads/`
- MongoDB data persists in a Docker volume

## 🤝 Contributing

1. Follow the existing code style
2. Use TypeScript for all new code
3. Run `npm run type-check` before committing
4. Test with all three example SVG files

## 📄 License

MIT
