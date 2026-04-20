# TRIVIO - Real Reviews, Real Trust

<div align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=json-web-tokens&logoColor=white" alt="JWT" />
</div>

<div align="center">
  <h3>🎯 A Revolutionary E-commerce Platform with Video Reviews</h3>
  <p><strong>Transforming online shopping with authentic video testimonials and creator-driven content</strong></p>
</div>

---

## 📋 Table of Contents

- [🎯 Overview](#-overview)
- [✨ Key Features](#-key-features)
- [🏗️ Architecture](#️-architecture)
- [🛠️ Technology Stack](#️-technology-stack)
- [📊 Project Statistics](#-project-statistics)
- [🚀 Quick Start](#-quick-start)
- [📖 Detailed Setup Guide](#-detailed-setup-guide)
- [👥 User Roles & Demo Accounts](#-user-roles--demo-accounts)
- [🔧 API Documentation](#-api-documentation)
- [📈 Development Timeline](#-development-timeline)
- [🎓 Learning Outcomes](#-learning-outcomes)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [👨‍💻 Author](#-author)

---

## 🎯 Overview

**TRIVIO** is a cutting-edge e-commerce platform that revolutionizes online shopping by integrating authentic video reviews directly into the product discovery process. Built with modern web technologies, it empowers content creators to monetize their genuine product experiences while providing consumers with trustworthy, visual product insights.

### 🎯 Mission
> "Bridging the gap between authentic product experiences and informed purchasing decisions through creator-driven video content."

### 🎯 Vision
> "To become the world's most trusted platform for video-verified product reviews, fostering a community where genuine experiences drive commerce."

---

## ✨ Key Features

### 🛒 **Core E-commerce Features**
- **Product Catalog**: Comprehensive product listings with advanced filtering
- **Shopping Cart**: Seamless cart management with persistent storage
- **Secure Checkout**: Integrated payment processing with wallet credits
- **Order Management**: Complete order tracking and history
- **User Authentication**: JWT-based secure login/signup system

### 🎥 **Video Review System (OV2RS - Online Video Review System)**
- **Creator Dashboard**: Dedicated interface for content creators
- **Video Upload**: Cloud-integrated video upload system
- **Review Management**: Organized review requests and submissions
- **Monetization**: Reward system for quality video content
- **Quality Assurance**: Verified creator program

### 💰 **Wallet & Rewards System**
- **Digital Wallet**: Integrated payment and reward management
- **Creator Earnings**: Performance-based compensation
- **Discount System**: Wallet credit utilization
- **Transaction History**: Complete financial tracking

### 👥 **Multi-Role Architecture**
- **Customers**: Browse, purchase, and request reviews
- **Creators**: Generate video content and earn rewards
- **Administrators**: Platform management and oversight

---

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Frontend│    │   FastAPI Backend│    │   MongoDB       │
│                 │    │                 │    │   Database      │
│ • User Interface│◄──►│ • REST API      │◄──►│ • NoSQL Storage │
│ • State Mgmt    │    │ • Authentication │    │ • JSON Docs    │
│ • Responsive UI │    │ • Business Logic │    │ • Scalable     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
       │                       │                       │
       └───────────────────────┼───────────────────────┘
                               │
                    ┌─────────────────┐
                    │   JWT Tokens    │
                    │ • Secure Auth   │
                    │ • Session Mgmt  │
                    └─────────────────┘
```

### 🏛️ **System Components**

#### **Frontend Architecture**
- **React 18** with modern hooks and context API
- **Tailwind CSS** for responsive, utility-first styling
- **shadcn/ui** component library for consistent design
- **Axios** for API communication
- **React Router** for client-side navigation

#### **Backend Architecture**
- **FastAPI** framework for high-performance APIs
- **MongoDB** with Motor async driver
- **JWT Authentication** with secure token management
- **Pydantic** for data validation and serialization
- **bcrypt** for password hashing

#### **Database Design**
- **Users Collection**: Multi-role user management
- **Products Collection**: Comprehensive product catalog
- **Review Requests**: Creator assignment system
- **Video Reviews**: Content management
- **Wallet Transactions**: Financial tracking
- **Orders**: E-commerce transaction records

---

## 🛠️ Technology Stack

### **Frontend Technologies**
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.x | UI Framework |
| Tailwind CSS | 3.x | Styling Framework |
| shadcn/ui | Latest | Component Library |
| Axios | 1.x | HTTP Client |
| React Router | 6.x | Navigation |
| Lucide React | Latest | Icon Library |

### **Backend Technologies**
| Technology | Version | Purpose |
|------------|---------|---------|
| FastAPI | 0.110.1 | Web Framework |
| Python | 3.8+ | Runtime |
| MongoDB | Latest | Database |
| Motor | 3.3.1 | Async MongoDB Driver |
| Pydantic | 2.12.5 | Data Validation |
| JWT | Latest | Authentication |
| bcrypt | 4.1.3 | Password Hashing |

### **Development Tools**
| Tool | Purpose |
|------|---------|
| Git | Version Control |
| VS Code | IDE |
| Postman | API Testing |
| MongoDB Compass | Database Management |
| npm/yarn | Package Management |

---

## 📊 Project Statistics

### **📈 Development Metrics**
- **Total Files**: 106
- **Lines of Code**: 43,645+
- **Development Time**: 2 weeks
- **Commits**: 1 (Initial release)
- **Contributors**: 1

### **📊 Code Distribution**
- **Frontend**: ~65% (React components, styling, UI logic)
- **Backend**: ~25% (API endpoints, business logic, models)
- **Configuration**: ~5% (Environment, dependencies, scripts)
- **Documentation**: ~5% (README, setup guides, comments)

### **🎯 Feature Completeness**
- ✅ User Authentication (100%)
- ✅ Product Management (95%)
- ✅ Video Review System (90%)
- ✅ Wallet System (85%)
- ✅ Admin Dashboard (70%)
- ✅ Responsive Design (100%)

---

## 🚀 Quick Start

### **Prerequisites**
- Node.js 16+ and npm
- Python 3.8+
- MongoDB (local or Atlas)
- Git

### **Installation**

```bash
# Clone the repository
git clone https://github.com/Ajeet-kumar-05/TRIVIO.git
cd TRIVIO

# Backend setup
cd backend
pip install -r requirements.txt
python seed_db.py  # Optional: Load demo data

# Frontend setup
cd ../frontend
npm install
```

### **Running the Application**

```bash
# Terminal 1: Start MongoDB
mongod --dbpath C:\mongodb\data

# Terminal 2: Start Backend
cd backend
python -m uvicorn server:app --reload --host 0.0.0.0 --port 8000

# Terminal 3: Start Frontend
cd frontend
npm start
```

### **Access URLs**
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

---

## 📖 Detailed Setup Guide

### **Step 1: Environment Setup**

#### **MongoDB Installation**
```bash
# Download from: https://www.mongodb.com/try/download/community
# Create data directory
mkdir C:\mongodb\data

# Start MongoDB
C:\mongodb\bin\mongod.exe --dbpath C:\mongodb\data
```

#### **Python Environment**
```bash
# Install dependencies
cd backend
pip install -r requirements.txt

# Verify installation
python -c "import fastapi, motor, jwt; print('✅ All dependencies installed')"
```

#### **Node.js Environment**
```bash
# Install dependencies
cd frontend
npm install

# Verify installation
npm list --depth=0
```

### **Step 2: Configuration**

#### **Backend Configuration (.env)**
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=trivio_db
JWT_SECRET_KEY=your-super-secret-jwt-key-change-in-production
DEBUG=True
```

#### **Frontend Configuration (.env)**
```env
REACT_APP_BACKEND_URL=http://localhost:8000
```

### **Step 3: Database Initialization**
```bash
cd backend
python seed_db.py
```

**This creates:**
- 3 demo users (Customer, Creator, Admin)
- 4 sample products
- 2 video reviews
- Wallet balances and transactions

### **Step 4: Launch Application**

#### **Development Mode**
```bash
# Terminal 1: Database
mongod --dbpath C:\mongodb\data

# Terminal 2: Backend API
cd backend
python -m uvicorn server:app --reload --host 0.0.0.0 --port 8000

# Terminal 3: Frontend UI
cd frontend
npm start
```

#### **Production Mode**
```bash
# Backend
pip install gunicorn
gunicorn -w 4 -k uvicorn.workers.UvicornWorker server:app --bind 0.0.0.0:8000

# Frontend
npm run build
# Deploy build/ folder to web server
```

---

## 👥 User Roles & Demo Accounts

### **👤 Customer Role**
- Browse products and video reviews
- Add items to cart and checkout
- Request video reviews for products
- Use wallet credits for discounts
- Track order history

**Demo Account:**
- Email: `customer@trivio.com`
- Password: `password123`

### **🎬 Creator Role**
- Accept video review requests
- Upload and manage video content
- Earn rewards for completed reviews
- Track earnings and performance
- Access creator dashboard

**Demo Account:**
- Email: `creator@trivio.com`
- Password: `password123`

### **⚙️ Admin Role**
- Manage products and categories
- Oversee review requests
- Monitor platform analytics
- Manage user accounts
- Access admin dashboard

**Demo Account:**
- Email: `admin@trivio.com`
- Password: `admin123`

---

## 🔧 API Documentation

### **Authentication Endpoints**

```http
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### **Product Endpoints**

```http
GET  /api/products
GET  /api/products/{id}
POST /api/products
PUT  /api/products/{id}
```

### **Review System Endpoints**

```http
POST /api/review-requests
GET  /api/review-requests
POST /api/creator/accept-task
POST /api/creator/upload-review
```

### **Wallet Endpoints**

```http
GET  /api/wallet/balance
GET  /api/wallet/transactions
```

### **Interactive API Docs**
Visit `http://localhost:8000/docs` for complete Swagger documentation.

---

## 📈 Development Timeline

### **Phase 1: Planning & Design (2 days)**
- ✅ Project conceptualization
- ✅ Technology stack selection
- ✅ Database schema design
- ✅ UI/UX wireframing
- ✅ Feature prioritization

### **Phase 2: Backend Development (4 days)**
- ✅ FastAPI server setup
- ✅ MongoDB integration
- ✅ Authentication system
- ✅ Product management APIs
- ✅ Review request system
- ✅ Wallet and transaction APIs

### **Phase 3: Frontend Development (4 days)**
- ✅ React application setup
- ✅ Authentication flow
- ✅ Product catalog UI
- ✅ Shopping cart functionality
- ✅ Creator dashboard
- ✅ Admin interface

### **Phase 4: Integration & Testing (2 days)**
- ✅ API integration
- ✅ End-to-end testing
- ✅ Bug fixes and optimization
- ✅ Demo data seeding
- ✅ Documentation

### **Phase 5: Deployment & Finalization (1 day)**
- ✅ GitHub repository setup
- ✅ Professional README creation
- ✅ Final testing and validation
- ✅ Project documentation

**Total Development Time: ~13 days**

---

## 🎓 Learning Outcomes

### **Technical Skills Acquired**
- ✅ **Full-Stack Development**: React + FastAPI integration
- ✅ **Database Design**: MongoDB schema optimization
- ✅ **Authentication**: JWT implementation and security
- ✅ **API Design**: RESTful API development
- ✅ **State Management**: React Context and hooks
- ✅ **UI/UX Design**: Modern responsive interfaces
- ✅ **Version Control**: Git workflow and GitHub
- ✅ **Deployment**: Production-ready application setup

### **Soft Skills Developed**
- ✅ **Project Management**: Timeline planning and execution
- ✅ **Problem Solving**: Debugging and issue resolution
- ✅ **Documentation**: Technical writing and guides
- ✅ **Code Quality**: Best practices and standards
- ✅ **Research**: Technology evaluation and selection

### **Business Understanding**
- ✅ **E-commerce Models**: Platform business logic
- ✅ **Monetization Strategies**: Creator economy principles
- ✅ **User Experience**: Customer journey optimization
- ✅ **Market Analysis**: Competitive landscape assessment

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

### **Development Setup**
```bash
# Fork the repository
# Clone your fork
git clone https://github.com/your-username/TRIVIO.git

# Create feature branch
git checkout -b feature/amazing-feature

# Make changes and commit
git add .
git commit -m "Add amazing feature"

# Push to your fork
git push origin feature/amazing-feature

# Create Pull Request
```

### **Contribution Guidelines**
- Follow the existing code style
- Add tests for new features
- Update documentation
- Ensure all tests pass
- Use meaningful commit messages

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Ajeet Kumar**
- 📧 Email: ajeet@example.com
- 🔗 GitHub: [Ajeet-kumar-05](https://github.com/Ajeet-kumar-05)
- 📱 LinkedIn: [Your LinkedIn Profile]
- 🌐 Portfolio: [Your Portfolio Website]

### **About the Developer**
This project was developed as part of a comprehensive full-stack development learning experience. The implementation demonstrates modern web development practices, scalable architecture design, and attention to user experience.

---

## 🙏 Acknowledgments

- **FastAPI** team for the amazing web framework
- **React** community for the powerful UI library
- **MongoDB** for the flexible NoSQL database
- **Tailwind CSS** for the utility-first styling approach
- **shadcn/ui** for the beautiful component library

---

## 📞 Support

If you have any questions or need help:

1. Check the [Setup Instructions](SETUP_INSTRUCTIONS.txt)
2. Review the [API Documentation](http://localhost:8000/docs)
3. Open an [Issue](https://github.com/Ajeet-kumar-05/TRIVIO/issues) on GitHub
4. Contact the maintainer

---

<div align="center">
  <p><strong>⭐ Star this repository if you found it helpful!</strong></p>
  <p><em>Built with ❤️ for the creator economy</em></p>
</div>
