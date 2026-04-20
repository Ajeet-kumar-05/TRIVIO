# 📥 How to Download and Run Locally

## Method 1: Direct File Copy (Recommended)

Since you're viewing this on the deployment, you can copy individual files or use the complete package.

### Download Complete Package:

**Option A: Use Terminal/Command Prompt**
```bash
# Create project directory
mkdir shophub-ecommerce
cd shophub-ecommerce
```

**Option B: Download via Browser**

The complete source code is available in the package at:
`/app/shophub-ecommerce-complete/`

---

## 📦 Complete Package Contents

### Backend Files (`backend/`)
```
backend/
├── server.py              # Main FastAPI application (558 lines)
├── models.py              # Pydantic data models
├── seed_db.py             # Database seeder script
├── requirements.txt       # Python dependencies
└── .env                   # Environment configuration
```

### Frontend Files (`frontend/`)
```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/           # 40+ Shadcn components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ReviewRequestButton.jsx
│   │   ├── VideoReviewSection.jsx
│   │   └── WalletDisplay.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Orders.jsx
│   │   ├── Admin.jsx
│   │   └── CreatorDashboard.jsx
│   ├── context/
│   │   ├── AuthContext.js
│   │   └── CartContext.js
│   ├── services/
│   │   └── api.js
│   ├── hooks/
│   │   └── use-toast.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── craco.config.js
├── tailwind.config.js
└── .env
```

---

## 🚀 Step-by-Step Setup Guide

### Prerequisites Installation

1. **Install Node.js** (v18+)
   - Download: https://nodejs.org/
   - Verify: `node --version`

2. **Install Python** (v3.9+)
   - Download: https://python.org/
   - Verify: `python --version`

3. **Install MongoDB** (v5.0+)
   - Download: https://www.mongodb.com/try/download/community
   - Verify: `mongosh --version`

4. **Install Yarn**
   ```bash
   npm install -g yarn
   ```

---

### Setup Instructions

#### Step 1: Create Project Structure

```bash
# Create main directory
mkdir shophub-ecommerce
cd shophub-ecommerce

# Create subdirectories
mkdir backend frontend
```

#### Step 2: Setup Backend

```bash
cd backend

# Create files (copy content from sections below)
# - server.py
# - models.py
# - seed_db.py
# - requirements.txt
# - .env

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start MongoDB (if not running)
# Windows: net start MongoDB
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Seed database
python seed_db.py

# Start backend
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

**Backend should now be running at http://localhost:8001**

#### Step 3: Setup Frontend (New Terminal)

```bash
cd frontend

# Create all files and folders
# Copy package.json, then:
yarn install

# Create .env file
# Add: REACT_APP_BACKEND_URL=http://localhost:8001

# Start frontend
yarn start
```

**Frontend should now be running at http://localhost:3000**

---

## 📋 Key File Contents

### 1. `backend/requirements.txt`
```txt
fastapi==0.110.1
uvicorn==0.25.0
motor==3.3.1
pymongo==4.5.0
pydantic>=2.6.4
python-dotenv>=1.0.1
pyjwt>=2.10.1
passlib[bcrypt]>=1.7.4
python-jose>=3.3.0
python-multipart>=0.0.9
cryptography>=42.0.8
requests>=2.31.0
```

### 2. `backend/.env`
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=shophub_db
JWT_SECRET_KEY=your-super-secret-jwt-key-change-in-production-2024
CORS_ORIGINS=*
```

### 3. `frontend/.env`
```env
REACT_APP_BACKEND_URL=http://localhost:8001
WDS_SOCKET_PORT=3000
ENABLE_HEALTH_CHECK=false
```

---

## 🎯 Quick Verification

### 1. Test Backend
```bash
# Health check
curl http://localhost:8001/api/health

# Should return: {"status":"healthy","timestamp":"..."}
```

### 2. Test Frontend
- Open http://localhost:3000 in browser
- Should see ShopHub homepage with products

### 3. Test Login
- Click "Sign In"
- Email: `customer@shophub.com`
- Password: `password123`
- Should redirect to homepage with wallet displayed

---

## 👥 Test Accounts (Pre-seeded)

| Role | Email | Password | Features |
|------|-------|----------|----------|
| Customer | customer@shophub.com | password123 | Browse, buy, request reviews ($50 wallet) |
| Creator | creator@shophub.com | password123 | Accept tasks, upload reviews ($100 wallet) |
| Admin | admin@shophub.com | admin123 | Manage products, monitor system |

---

## 🔧 Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
mongosh

# If error, start MongoDB:
# Windows: net start MongoDB
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### Port Already in Use
```bash
# Change port in backend/.env:
# Use 8002 instead of 8001

# Or kill process using the port:
# Windows: netstat -ano | findstr :8001
# Mac/Linux: lsof -i :8001
```

### Dependencies Installation Failed
```bash
# Backend: Make sure Python 3.9+ is installed
python --version

# Frontend: Clear cache and reinstall
rm -rf node_modules yarn.lock
yarn install
```

---

## 📥 Get All Files

### Option 1: Copy from Deployment

All files are available at `/app/shophub-ecommerce-complete/`

### Option 2: Download Package

Download complete ZIP: `/app/shophub-ecommerce-complete.zip`

### Option 3: Manual File Creation

I can provide you with the complete content of each file. Just ask:
- "Show me server.py content"
- "Show me package.json content"
- etc.

---

## 🎉 What You'll Get

✅ Full-stack e-commerce application
✅ Product browsing, cart, checkout
✅ User authentication (JWT + Google OAuth ready)
✅ OV2RS video review system
✅ Creator dashboard with task management
✅ Wallet & rewards system
✅ Admin panel for product management
✅ Fully responsive design
✅ Production-ready code with optimizations

---

## 📚 Additional Resources

- **Full Setup Guide:** `/app/LOCAL_SETUP_GUIDE.md`
- **API Documentation:** http://localhost:8001/docs (when running)
- **Code Quality Report:** `/app/CODE_QUALITY_FIXES.md`
- **API Contracts:** `/app/contracts.md`

---

## 🤝 Need Help?

1. Check the troubleshooting section above
2. Review API documentation at http://localhost:8001/docs
3. Check browser console for frontend errors
4. Check terminal logs for backend errors

---

**Ready to start? Follow the setup instructions above! 🚀**
