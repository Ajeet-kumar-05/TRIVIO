#!/bin/bash

# ShopHub E-Commerce - Complete Source Code Package Creator
# This script packages all source code for local setup

echo "📦 Creating ShopHub E-Commerce Package..."
echo ""

# Create package directory
PACKAGE_DIR="shophub-ecommerce-complete"
rm -rf $PACKAGE_DIR
mkdir -p $PACKAGE_DIR

# Create backend directory structure
mkdir -p $PACKAGE_DIR/backend

# Copy backend files
echo "📄 Copying backend files..."
cp /app/backend/server.py $PACKAGE_DIR/backend/
cp /app/backend/models.py $PACKAGE_DIR/backend/
cp /app/backend/seed_db.py $PACKAGE_DIR/backend/
cp /app/backend/requirements.txt $PACKAGE_DIR/backend/

# Create backend .env template
cat > $PACKAGE_DIR/backend/.env << 'EOF'
MONGO_URL=mongodb://localhost:27017
DB_NAME=shophub_db
JWT_SECRET_KEY=your-super-secret-jwt-key-change-in-production-2024
CORS_ORIGINS=*
EOF

# Create frontend directory structure
mkdir -p $PACKAGE_DIR/frontend/src/{components,pages,context,services,hooks}
mkdir -p $PACKAGE_DIR/frontend/src/components/ui
mkdir -p $PACKAGE_DIR/frontend/public

echo "📄 Copying frontend files..."

# Copy frontend source files
cp /app/frontend/src/App.js $PACKAGE_DIR/frontend/src/
cp /app/frontend/src/App.css $PACKAGE_DIR/frontend/src/
cp /app/frontend/src/index.js $PACKAGE_DIR/frontend/src/
cp /app/frontend/src/index.css $PACKAGE_DIR/frontend/src/
cp /app/frontend/src/mockData.js $PACKAGE_DIR/frontend/src/

# Copy components
cp /app/frontend/src/components/*.jsx $PACKAGE_DIR/frontend/src/components/ 2>/dev/null || true
cp -r /app/frontend/src/components/ui/* $PACKAGE_DIR/frontend/src/components/ui/ 2>/dev/null || true

# Copy pages
cp /app/frontend/src/pages/*.jsx $PACKAGE_DIR/frontend/src/pages/ 2>/dev/null || true

# Copy context
cp /app/frontend/src/context/*.js $PACKAGE_DIR/frontend/src/context/ 2>/dev/null || true

# Copy services
cp /app/frontend/src/services/*.js $PACKAGE_DIR/frontend/src/services/ 2>/dev/null || true

# Copy hooks
cp /app/frontend/src/hooks/*.js $PACKAGE_DIR/frontend/src/hooks/ 2>/dev/null || true

# Copy config files
cp /app/frontend/package.json $PACKAGE_DIR/frontend/
cp /app/frontend/craco.config.js $PACKAGE_DIR/frontend/
cp /app/frontend/tailwind.config.js $PACKAGE_DIR/frontend/

# Copy public files
cp /app/frontend/public/index.html $PACKAGE_DIR/frontend/public/ 2>/dev/null || true

# Create frontend .env template
cat > $PACKAGE_DIR/frontend/.env << 'EOF'
REACT_APP_BACKEND_URL=http://localhost:8001
WDS_SOCKET_PORT=3000
ENABLE_HEALTH_CHECK=false
EOF

# Copy documentation
echo "📄 Copying documentation..."
cp /app/LOCAL_SETUP_GUIDE.md $PACKAGE_DIR/README.md
cp /app/contracts.md $PACKAGE_DIR/API_CONTRACTS.md 2>/dev/null || true
cp /app/CODE_QUALITY_FIXES.md $PACKAGE_DIR/ 2>/dev/null || true

# Create setup script for Windows
cat > $PACKAGE_DIR/setup-windows.bat << 'EOF'
@echo off
echo Installing ShopHub E-Commerce...
echo.

echo Step 1: Setting up Backend...
cd backend
python -m venv venv
call venv\Scripts\activate
pip install -r requirements.txt
python seed_db.py
echo Backend setup complete!
echo.

echo Step 2: Setting up Frontend...
cd ..\frontend
call yarn install
echo Frontend setup complete!
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the application:
echo 1. Backend: cd backend && venv\Scripts\activate && uvicorn server:app --host 0.0.0.0 --port 8001 --reload
echo 2. Frontend: cd frontend && yarn start
echo.
echo Test Accounts:
echo Customer: customer@shophub.com / password123
echo Creator: creator@shophub.com / password123
echo Admin: admin@shophub.com / admin123
echo.
pause
EOF

# Create setup script for Mac/Linux
cat > $PACKAGE_DIR/setup-unix.sh << 'EOF'
#!/bin/bash

echo "Installing ShopHub E-Commerce..."
echo ""

echo "Step 1: Setting up Backend..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python seed_db.py
echo "Backend setup complete!"
echo ""

echo "Step 2: Setting up Frontend..."
cd ../frontend
yarn install
echo "Frontend setup complete!"
echo ""

echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "To start the application:"
echo "1. Backend: cd backend && source venv/bin/activate && uvicorn server:app --host 0.0.0.0 --port 8001 --reload"
echo "2. Frontend: cd frontend && yarn start"
echo ""
echo "Test Accounts:"
echo "Customer: customer@shophub.com / password123"
echo "Creator: creator@shophub.com / password123"
echo "Admin: admin@shophub.com / admin123"
echo ""
EOF

chmod +x $PACKAGE_DIR/setup-unix.sh

# Create quick start guide
cat > $PACKAGE_DIR/QUICKSTART.md << 'EOF'
# ShopHub E-Commerce - Quick Start

## Prerequisites
- Node.js 18+
- Python 3.9+
- MongoDB 5.0+
- Yarn

## Setup (5 Minutes)

### Windows:
```cmd
setup-windows.bat
```

### Mac/Linux:
```bash
chmod +x setup-unix.sh
./setup-unix.sh
```

## Manual Setup

### 1. Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python seed_db.py
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

### 2. Frontend (New Terminal)
```bash
cd frontend
yarn install
yarn start
```

## Access
- Frontend: http://localhost:3000
- Backend API: http://localhost:8001
- API Docs: http://localhost:8001/docs

## Test Accounts
- **Customer:** customer@shophub.com / password123
- **Creator:** creator@shophub.com / password123
- **Admin:** admin@shophub.com / admin123

## Features
✅ E-commerce (products, cart, checkout, orders)
✅ OV2RS Video Review System
✅ Wallet & Rewards
✅ Admin Panel
✅ Creator Dashboard

For detailed documentation, see README.md
EOF

# Create package info
cat > $PACKAGE_DIR/PACKAGE_INFO.txt << EOF
ShopHub E-Commerce with OV2RS
==============================

Package Created: $(date)
Version: 1.0.0

Contents:
- Complete backend (FastAPI + MongoDB)
- Complete frontend (React + Tailwind)
- Database seeder with sample data
- Setup scripts for Windows & Unix
- Comprehensive documentation

Files Included:
- Backend: $(find $PACKAGE_DIR/backend -type f | wc -l) files
- Frontend: $(find $PACKAGE_DIR/frontend -type f | wc -l) files
- Documentation: $(find $PACKAGE_DIR -maxdepth 1 -name "*.md" | wc -l) guides

To get started:
1. Read QUICKSTART.md for 5-minute setup
2. Or read README.md for detailed instructions
3. Run setup script for your OS

Support: Check README.md troubleshooting section
EOF

# Create zip archive
echo "📦 Creating ZIP archive..."
cd /app
tar -czf shophub-ecommerce-complete.tar.gz $PACKAGE_DIR
zip -r shophub-ecommerce-complete.zip $PACKAGE_DIR > /dev/null 2>&1

echo ""
echo "✅ Package created successfully!"
echo ""
echo "📦 Package Location:"
echo "   - /app/$PACKAGE_DIR/"
echo "   - /app/shophub-ecommerce-complete.tar.gz"
echo "   - /app/shophub-ecommerce-complete.zip"
echo ""
echo "📊 Package Stats:"
echo "   - Backend files: $(find $PACKAGE_DIR/backend -type f | wc -l)"
echo "   - Frontend files: $(find $PACKAGE_DIR/frontend -type f | wc -l)"
echo "   - Total size: $(du -sh $PACKAGE_DIR | cut -f1)"
echo ""
echo "📥 Download Instructions:"
echo "   1. Download the ZIP file"
echo "   2. Extract it"
echo "   3. Follow QUICKSTART.md"
echo ""
echo "🎉 Ready to go!"
