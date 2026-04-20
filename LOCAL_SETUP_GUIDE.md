# ShopHub E-Commerce with OV2RS - Local Setup Guide

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **Python** (v3.9 or higher) - [Download](https://www.python.org/)
- **MongoDB** (v5.0 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/)
- **Yarn** (npm install -g yarn)

---

## 🚀 Quick Start (5 Minutes)

### Step 1: Clone/Download the Project

```bash
# Create project directory
mkdir shophub-ecommerce
cd shophub-ecommerce

# Create backend and frontend folders
mkdir backend frontend
```

### Step 2: Setup Backend

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies (requirements.txt provided below)
pip install -r requirements.txt

# Create .env file (content provided below)
# Copy .env content from "Backend .env File" section

# Seed database with sample data
python seed_db.py

# Start backend server
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

Backend will run at: http://localhost:8001

### Step 3: Setup Frontend (New Terminal)

```bash
cd frontend

# Install dependencies
yarn install

# Create .env file (content provided below)
# Copy .env content from "Frontend .env File" section

# Start frontend
yarn start
```

Frontend will run at: http://localhost:3000

---

## 📁 Complete File Structure

```
shophub-ecommerce/
├── backend/
│   ├── venv/                    # Python virtual environment
│   ├── server.py                # Main FastAPI application
│   ├── models.py                # Pydantic models
│   ├── seed_db.py               # Database seeder
│   ├── requirements.txt         # Python dependencies
│   └── .env                     # Backend environment variables
│
└── frontend/
    ├── node_modules/            # Node dependencies
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── ui/              # Shadcn UI components (40+ files)
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── ProductCard.jsx
    │   │   ├── ReviewRequestButton.jsx
    │   │   ├── VideoReviewSection.jsx
    │   │   └── WalletDisplay.jsx
    │   ├── context/
    │   │   ├── AuthContext.js
    │   │   └── CartContext.js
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
    │   ├── services/
    │   │   └── api.js
    │   ├── hooks/
    │   │   └── use-toast.js
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   ├── index.css
    │   └── mockData.js
    ├── package.json
    ├── craco.config.js
    ├── tailwind.config.js
    └── .env

```

---

## 🔧 Configuration Files

### Backend .env File

Create `backend/.env`:

```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=shophub_db
JWT_SECRET_KEY=your-super-secret-jwt-key-change-in-production-2024
CORS_ORIGINS=*
```

### Frontend .env File

Create `frontend/.env`:

```env
REACT_APP_BACKEND_URL=http://localhost:8001
WDS_SOCKET_PORT=3000
ENABLE_HEALTH_CHECK=false
```

### Backend requirements.txt

Create `backend/requirements.txt`:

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

### Frontend package.json

Create `frontend/package.json`:

```json
{
  "name": "shophub-frontend",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "@hookform/resolvers": "^5.0.1",
    "@radix-ui/react-accordion": "^1.2.8",
    "@radix-ui/react-alert-dialog": "^1.1.11",
    "@radix-ui/react-aspect-ratio": "^1.1.4",
    "@radix-ui/react-avatar": "^1.1.7",
    "@radix-ui/react-checkbox": "^1.2.3",
    "@radix-ui/react-collapsible": "^1.1.8",
    "@radix-ui/react-context-menu": "^2.2.12",
    "@radix-ui/react-dialog": "^1.1.11",
    "@radix-ui/react-dropdown-menu": "^2.1.12",
    "@radix-ui/react-hover-card": "^1.1.11",
    "@radix-ui/react-label": "^2.1.4",
    "@radix-ui/react-menubar": "^1.1.12",
    "@radix-ui/react-navigation-menu": "^1.2.10",
    "@radix-ui/react-popover": "^1.1.11",
    "@radix-ui/react-progress": "^1.1.4",
    "@radix-ui/react-radio-group": "^1.3.4",
    "@radix-ui/react-scroll-area": "^1.2.6",
    "@radix-ui/react-select": "^2.2.2",
    "@radix-ui/react-separator": "^1.1.4",
    "@radix-ui/react-slider": "^1.3.2",
    "@radix-ui/react-slot": "^1.2.0",
    "@radix-ui/react-switch": "^1.2.2",
    "@radix-ui/react-tabs": "^1.1.9",
    "@radix-ui/react-toast": "^1.2.11",
    "@radix-ui/react-toggle": "^1.1.6",
    "@radix-ui/react-toggle-group": "^1.1.7",
    "@radix-ui/react-tooltip": "^1.2.4",
    "axios": "^1.8.4",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "^1.1.1",
    "date-fns": "^4.1.0",
    "embla-carousel-react": "^8.6.0",
    "input-otp": "^1.4.2",
    "lucide-react": "^0.507.0",
    "next-themes": "^0.4.6",
    "react": "^19.0.0",
    "react-day-picker": "8.10.1",
    "react-dom": "^19.0.0",
    "react-hook-form": "^7.56.2",
    "react-resizable-panels": "^3.0.1",
    "react-router-dom": "^7.5.1",
    "react-scripts": "5.0.1",
    "sonner": "^2.0.3",
    "tailwind-merge": "^3.2.0",
    "tailwindcss-animate": "^1.0.7",
    "vaul": "^1.1.2",
    "zod": "^3.24.4"
  },
  "scripts": {
    "start": "craco start",
    "build": "craco build",
    "test": "craco test"
  },
  "devDependencies": {
    "@craco/craco": "^7.1.0",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17"
  },
  "browserslist": {
    "production": [">0.2%", "not dead", "not op_mini all"],
    "development": ["last 1 chrome version", "last 1 firefox version", "last 1 safari version"]
  }
}
```

---

## 📦 Download Complete Source Code

I'll provide you with a download link for all source files. You can also copy individual files from the sections below.

### Option 1: Download ZIP (Recommended)

```bash
# Download from your deployment
curl -o shophub-complete.zip https://ecom-full-deploy.preview.emergentagent.com/download-source

# Or use the GitHub repository (if available)
git clone https://github.com/yourusername/shophub-ecommerce.git
```

### Option 2: Copy Files Manually

I'll provide the complete source code for all critical files in the next sections.

---

## 🗃️ Database Setup

### Start MongoDB

```bash
# On Windows (if installed as service):
net start MongoDB

# On Mac:
brew services start mongodb-community

# On Linux:
sudo systemctl start mongod

# Verify MongoDB is running:
mongosh --eval "db.version()"
```

### Seed Sample Data

The `seed_db.py` script will create:
- 4 test users (customer, 2 creators, admin)
- 8 products with images
- 2 sample video reviews

```bash
cd backend
python seed_db.py
```

Expected output:
```
🌱 Seeding database...
✓ Cleared existing data
✓ Created 4 users
✓ Created 8 products
✓ Created 2 video reviews
✅ Database seeded successfully!
```

---

## 👥 Test Accounts

### Customer Account
- **Email:** customer@shophub.com
- **Password:** password123
- **Features:** Browse products, request video reviews, view wallet ($50 balance)

### Creator Account
- **Email:** creator@shophub.com
- **Password:** password123
- **Features:** Accept tasks, upload video reviews, earn rewards ($100 balance)

### Admin Account
- **Email:** admin@shophub.com
- **Password:** admin123
- **Features:** Manage products, view all review requests, monitor stats

---

## 🧪 Testing the Application

### 1. Test Backend API

```bash
# Health check
curl http://localhost:8001/api/health

# Get products
curl http://localhost:8001/api/products

# Login (get JWT token)
curl -X POST http://localhost:8001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"customer@shophub.com","password":"password123"}'
```

### 2. Test Frontend

1. Open http://localhost:3000
2. Click "Sign In" → Login with test credentials
3. Browse products → Click on a product
4. Click "Request Real Video Review" (OV2RS feature)
5. Login as creator → Go to "Creator Dashboard"
6. Accept a task → Upload a video review
7. Check wallet balance updates

---

## 🔍 Troubleshooting

### Issue: MongoDB Connection Failed

**Solution:**
```bash
# Check if MongoDB is running
mongosh

# If not running, start it:
# Windows: net start MongoDB
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### Issue: Port 8001 Already in Use

**Solution:**
```bash
# Find process using port 8001
# Windows: netstat -ano | findstr :8001
# Mac/Linux: lsof -i :8001

# Kill the process or change port in backend/.env
```

### Issue: Frontend Won't Start

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
yarn install
yarn start
```

### Issue: CORS Errors

**Solution:**
Make sure `backend/.env` has:
```env
CORS_ORIGINS=*
```

And restart backend:
```bash
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

---

## 📚 API Documentation

Once backend is running, visit:
- **API Docs:** http://localhost:8001/docs
- **Alternative Docs:** http://localhost:8001/redoc

---

## 🎯 Key Features to Test

### E-Commerce Features
✅ Product browsing with filters and search
✅ Add to cart with quantity/size selection
✅ Checkout with wallet credits
✅ Order history
✅ Admin product management

### OV2RS Features (Unique!)
✅ Request video review on any product
✅ Creator dashboard with task queue
✅ 24-hour deadline countdown
✅ Mock video upload (URL-based)
✅ Wallet rewards ($10 per review)
✅ Video reviews with verified badges

---

## 🚀 Production Deployment

### Deploy Backend (Railway/Render/Heroku)

1. Create account on Railway.app
2. Connect GitHub repository
3. Add environment variables
4. Deploy!

### Deploy Frontend (Vercel/Netlify)

1. Create account on Vercel
2. Import project
3. Set build command: `yarn build`
4. Add environment variable: `REACT_APP_BACKEND_URL`
5. Deploy!

---

## 📖 Next Steps

1. **Customize Design:** Update colors in `tailwind.config.js`
2. **Add Real Payments:** Integrate Stripe/PayPal
3. **Real Video Upload:** Integrate Cloudinary
4. **Email Notifications:** Add SendGrid
5. **Analytics:** Add Google Analytics

---

## 🤝 Support

For issues or questions:
- Check troubleshooting section above
- Review API documentation at http://localhost:8001/docs
- Check console logs for errors

---

## 📄 License

This project is open source and available for educational purposes.

---

**🎉 You're all set! Happy coding!**
