# SVG Design Manager

A full-stack TypeScript monorepo application for uploading, processing, and visualizing SVG files. Upload SVG files containing rectangles, automatically validate their coordinates, calculate coverage metrics, and view them on an interactive HTML Canvas with hover tooltips.

**Key Features:**
- 📤 Upload SVG files with drag-and-drop interface
- 🔍 Automatic rectangle extraction and validation
- 📊 Coverage ratio and metrics calculation
- 🎨 Interactive HTML Canvas preview with hover tooltips
- ⚠️ Issue detection (empty files, out-of-bounds rectangles)
- 💾 MongoDB storage with RESTful API

**Assignment**: Techtopia Full-Stack Home Assignment
**Status**: ✅ Production Ready
**Version**: 1.0.0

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

## 🚀 Quick Start

### 1. Install Dependencies

From the project root:

```bash
npm install
```

This will install dependencies for all packages (client, server, and shared).

### 2. Setup MongoDB with Docker

The project uses MongoDB running in a Docker container. Make sure Docker is installed and running on your system.

**Start MongoDB:**
```bash
docker-compose up -d
```

**Verify MongoDB is running:**
```bash
docker ps
# Should show a container named "svg-manager-mongo" running
```

**MongoDB Connection Details:**
- Host: `localhost`
- Port: `27017`
- Database: `svg-designs`
- Connection String: `mongodb://localhost:27017/svg-designs`

### 3. Configure Environment Variables

#### Backend Environment
```bash
cd packages/server
cp .env.example .env
```

Default `.env` configuration (usually no changes needed):
```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/svg-designs
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880
NODE_ENV=development
```

#### Frontend Environment
```bash
cd packages/client
cp .env.example .env
```

Default `.env` configuration (usually no changes needed):
```env
VITE_API_URL=http://localhost:3001/api
```

### 4. Create Uploads Directory

```bash
mkdir -p packages/server/uploads
```

### 5. Build Shared Package

The shared package contains TypeScript types used by both client and server:

```bash
cd packages/shared
npm run build
cd ../..
```

### 6. Run the Application

#### Option A: Run Both Services (Recommended)
From the root directory:

```bash
npm run dev
```

This will start:
- **Backend API**: http://localhost:3001
- **Frontend App**: http://localhost:5173

#### Option B: Run Services Separately

In separate terminal windows:

**Terminal 1 - Backend:**
```bash
npm run dev:server
# Server runs on http://localhost:3001
```

**Terminal 2 - Frontend:**
```bash
npm run dev:client
# Client runs on http://localhost:5173
```

### 7. Verify Setup

Open your browser and navigate to:
```
http://localhost:5173
```

You should see the SVG Design Manager upload page!

## 🎯 Complete Setup Script

For convenience, here's the complete setup in one script (run from project root):

```bash
# Install dependencies, Start MongoDB, Setup environment files, Create uploads directory, Build shared package
sh ./setup.sh

# Start the application
npm run dev
```

Then open http://localhost:5173 in your browser.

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

### Core Functionality
- ✅ **SVG Upload**: Drag & drop or file selection with client-side validation
- ✅ **Automatic Parsing**: Extracts SVG dimensions and all `<rect>` elements
- ✅ **Issue Detection**: Identifies EMPTY (no rectangles) and OUT_OF_BOUNDS rectangles
- ✅ **Metrics Calculation**: Accurate coverage ratio and rectangle count
- ✅ **MongoDB Storage**: Persistent storage with Mongoose ODM

### Canvas Visualization
- ✅ **HTML Canvas Rendering**: Rectangles drawn with `fillRect()` API
- ✅ **Smart Scaling**: Preserves aspect ratio with 20px padding
- ✅ **Color Accuracy**: Original fill colors applied
- ✅ **Visual Highlighting**: Red stroke (2px) for out-of-bounds rectangles

### Interactive Features
- ✅ **Mouse Tracking**: Real-time cursor position tracking
- ✅ **Hit Detection**: Accurate rectangle selection accounting for canvas transformations
- ✅ **Hover Feedback**: Blue stroke (3px) highlights hovered rectangles
- ✅ **Tooltips**: Displays position, size, fill color, area, and status
- ✅ **Cursor Change**: Pointer cursor indicates clickable rectangles

### User Experience
- ✅ **Responsive Design**: Works on mobile, tablet, and desktop
- ✅ **Loading States**: Clear feedback during async operations
- ✅ **Error Handling**: Graceful error messages and 404 pages
- ✅ **Design List**: Grid view with status badges and metrics
- ✅ **Design Details**: Comprehensive metadata and rectangles table

## 📖 Usage Examples

### Uploading an SVG

1. Navigate to http://localhost:5173/upload
2. Drag & drop an SVG file or click to select
3. Wait for upload confirmation
4. Automatically redirected to design details page

### Viewing Designs

1. Navigate to http://localhost:5173/designs
2. Browse grid of uploaded designs
3. See status badges (pending, processing, completed, failed)
4. View coverage ratio and rectangle count
5. Click any card to view details

### Exploring Canvas Preview

1. Open any completed design details page
2. View canvas with scaled rectangles
3. Hover over rectangles to see tooltip with:
   - Position (x, y coordinates)
   - Size (width × height)
   - Fill color (hex code)
   - Calculated area
   - Status (OK or Out of Bounds)
4. Notice visual feedback:
   - Normal rectangles: Fill color only
   - Out-of-bounds: Red 2px stroke
   - Hovered: Blue 3px stroke

### Using the API

**Upload SVG via cURL**:
```bash
curl -X POST http://localhost:3001/api/designs/upload \
  -F "file=@path/to/your-design.svg"
```

**List all designs**:
```bash
curl http://localhost:3001/api/designs | jq '.'
```

**Get specific design**:
```bash
curl http://localhost:3001/api/designs/<design-id> | jq '.'
```

## ⚠️ Known Limitations

### Scope Limitations (by design)
- **SVG Features**: Only `<rect>` elements are parsed. Other SVG shapes (circle, path, polygon, etc.) are ignored
- **Transforms**: SVG transforms, groups, and complex layouts are not supported
- **Styling**: Only the `fill` attribute is extracted. Stroke, opacity, and CSS styles are ignored
- **Canvas Keyboard Navigation**: Hover/tooltip feature requires mouse (inherent limitation of canvas element)

### Technical Constraints
- **File Size**: Maximum upload size is 5MB (configurable in `.env`)
- **File Format**: Only `.svg` files accepted
- **MIME Types**: Validated as `image/svg+xml`, `application/svg+xml`, or `text/xml`
- **Browser Support**: Requires modern browsers with Canvas API support

### Current Behavior
- **Mobile Hover**: Touch devices can't hover - tap to simulate (basic touch support)
- **Processing Time**: Large/complex SVGs may take 1-2 seconds to process
- **Overlapping Rectangles**: Topmost rectangle selected on hover (as designed)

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

## 🛑 Stopping the Application

### Stop Development Servers
Press `Ctrl+C` in the terminal where `npm run dev` is running.

If running services separately, press `Ctrl+C` in each terminal.

### Stop MongoDB
```bash
# Stop MongoDB container (data is preserved)
docker-compose down

# Stop and remove MongoDB data (warning: deletes all data permanently)
docker-compose down -v
```

### Kill Ports (if processes don't stop cleanly)
```bash
# Kill backend process on port 3001
lsof -ti:3001 | xargs kill -9

# Kill frontend process on port 5173
lsof -ti:5173 | xargs kill -9
```

## 📝 Development Notes

- The monorepo uses npm workspaces for package management
- The shared package must be built before running client/server in development
- File uploads are stored in `packages/server/uploads/`
- MongoDB data persists in a Docker volume
- Canvas rendering uses save/restore for transformation isolation
- Coordinate conversion accounts for padding and scale transformations