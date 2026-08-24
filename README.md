# 🚀 SkillLaunch - Startup Platform

A full-stack web application connecting entrepreneurs, skill learners, and service vendors in one comprehensive ecosystem. Learn skills, build businesses, and connect with local talent.

![JavaScript](https://img.shields.io/badge/JavaScript-99.1%25-yellow?style=flat-square)
![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-green?style=flat-square)
![React](https://img.shields.io/badge/Frontend-React%2019-blue?style=flat-square)
![Database](https://img.shields.io/badge/Database-MySQL-orange?style=flat-square)
![Status](https://img.shields.io/badge/Status-Active%20Development-brightgreen?style=flat-square)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [API Documentation](#api-documentation)
- [Usage Guide](#usage-guide)
- [Key Components](#key-components)
- [Database Schema](#database-schema)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)

---

## ✨ Features

### 🎓 **Learning Platform**
- Browse and enroll in courses across multiple categories
- Learn from experienced tutors and instructors
- Video-based course content (up to 5 videos per course)
- Interactive quizzes for each course
- Track learning progress with status and scores
- Complete courses and earn certificates
- Certificate generation with QR codes

### 💼 **Business & Vendor Ecosystem**
- Local vendor marketplace for handmade & artisanal skills
- Categories:
  - 🍳 Home Cooking
  - 🎂 Baking
  - 🌱 Urban Gardening
  - 🧼 Soap Making
  - 🕯️ Candle Making
  - 🧵 Embroidery
  - 💍 Jewellery Making
- Vendor matching based on location and skill category
- Order tracking and click analytics

### 📊 **Business Planning Tools**
- Budget planning calculator
- Business startup templates
- Cost tracking and financial planning
- Business dashboards for tracking metrics

### 🎨 **Creative Tools**
- Poster making with design templates
- Visual content creation for marketing
- Design templates library

### 👥 **User Management**
- Secure user registration & authentication
- Profile management
- User enrollment tracking
- Payment integration for premium courses

### 📱 **Admin Dashboard**
- Complete control over courses, users, and vendors
- View system-wide statistics
- Manage vendors and their listings
- Review user feedback and ratings
- User management (view, delete)

### 💬 **Feedback System**
- User feedback collection
- Rating system (1-5 stars)
- Multiple feedback types: Suggestions, Bug Reports, Compliments
- Admin feedback review and management

---

## 🛠️ Tech Stack

### **Backend**
- **Runtime**: Node.js
- **Framework**: Express.js v5.2.1
- **Database**: MySQL with Sequelize ORM
- **Authentication**: bcryptjs for password hashing
- **File Upload**: Multer (up to 100MB per file)
- **Utilities**:
  - `dotenv` - Environment configuration
  - `cors` - Cross-origin resource sharing
  - `string-similarity` - Vendor matching algorithm
- **Database Port**: 5000

### **Frontend**
- **Framework**: React 19.2.3
- **Build Tool**: Create React App
- **Styling**: 
  - Tailwind CSS 3.4.19
  - PostCSS for CSS processing
- **UI Components**:
  - Lucide React (icons)
  - Framer Motion (animations)
- **Utilities**:
  - React Router v7 for navigation
  - QR Code generation (`qrcode.react`)
  - PDF generation (`jspdf`, `html-to-image`, `html2canvas`)
- **Port**: 3000

### **Development Tools**
- Testing: Jest, React Testing Library, Espresso
- Linting & Quality: ESLint
- Version Control: Git

---

## 📁 Project Structure

```
FinalProject/
│
├── backend/
│   ├── server.js                 # Main Express server & API routes
│   ├── package.json              # Backend dependencies
│   ├── .env                       # Environment variables (not committed)
│   └── uploads/                  # File storage for course images & videos
│
└── frontend/
    ├── public/                   # Static assets
    ├── src/
    │   ├── components/
    │   │   ├── HomePage.jsx              # Landing page
    │   │   ├── Navbar.jsx                # Navigation bar
    │   │   ├── Login.jsx                 # User login
    │   │   ├── Register.jsx              # User registration
    │   │   ├── ProfilePage.jsx           # User profile
    │   │   ├── LearnPage.jsx             # Course browsing & enrollment
    │   │   ├── CoursePlayer.jsx          # Video course player
    │   │   ├── CertificateModal.jsx      # Certificate generation
    │   │   │
    │   │   ├── CourseAdder.jsx           # Tutor: Add/Edit courses
    │   │   ├── FreePlan.jsx              # Free courses listing
    │   │   ├── PaidPlan.jsx              # Paid courses listing
    │   │   ├── PaymentPage.jsx           # Payment processing
    │   │   ├── ProPayment.jsx            # Premium payment flows
    │   │   │
    │   │   ├── SkillsPaid.jsx            # Paid skills marketplace
    │   │   ├── AddVendor.jsx             # Vendor registration
    │   │   ├── VendorDashboard.jsx       # Vendor management
    │   │   │
    │   │   ├── Budgetplan.jsx            # Budget planning tool
    │   │   ├── Postermaking.jsx          # Poster creation tool
    │   │   ├── Tracker.jsx               # Business metrics tracker
    │   │   ├── StartUpPage.jsx           # Startup resources
    │   │   │
    │   │   ├── AdminDashboard.jsx        # Admin panel
    │   │   ├── Support.jsx               # Feedback & support
    │   │   ├── Enrollment.jsx            # Enrollment management
    │   │   │
    │   │   ├── ProtectedRoute.jsx        # Route protection middleware
    │   │
    │   ├── App.js                 # Main app routing
    │   ├── App.css                # Global styles
    │   ├── index.js               # React entry point
    │   ├── index.css              # Global CSS
    │   ├── assets/                # Images, icons, etc.
    │   │
    │   ├── package.json           # Frontend dependencies
    │   ├── tailwind.config.js     # Tailwind CSS configuration
    │   └── postcss.config.js      # PostCSS configuration
    │
    └── README.md                  # Create React App documentation
```

---

## 📦 Installation & Setup

### **Prerequisites**
- Node.js (v16 or higher)
- npm or yarn
- MySQL Server (running locally or remotely)
- Git

### **Step 1: Clone the Repository**

```bash
git clone https://github.com/lourdumary14506-max/FinalProject.git
cd FinalProject
```

### **Step 2: Backend Setup**

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
DB_NAME=skilllaunch_db
DB_USER=root
DB_PASSWORD=startupproject2026
DB_HOST=localhost
DB_PORT=3306
NODE_ENV=development
PORT=5000
EOF

# Make sure MySQL is running and database exists
# mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS skilllaunch_db;"

# Start the backend server
npm start
# Server runs on http://localhost:5000
```

### **Step 3: Frontend Setup**

```bash
cd ../frontend

# Install dependencies
npm install

# Start the development server
npm start
# App opens at http://localhost:3000
```

### **Step 4: Build for Production**

```bash
# Backend: Already production-ready
# Frontend:
npm run build
# Creates optimized build in /build directory
```

---

## 🔌 API Documentation

### **Authentication Routes**

#### Register User
```http
POST /api/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "city": "Chennai"
}

Response: { name, email }
```

#### Login User
```http
POST /api/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: { name, email, city }
```

---

### **Course Routes**

#### Get All Courses
```http
GET /api/courses
Response: Array of course objects
```

#### Create Course (Tutor/Admin Only)
```http
POST /api/courses
Authorization: user-email: tutor1@gmail.com (header)
Content-Type: multipart/form-data

Fields:
- title, category, level, price, amount
- image (file)
- video_0, video_1, ..., video_4 (optional files)
- quiz (JSON string or object)
- authorEmail
```

#### Update Course
```http
PUT /api/courses/:id
Authorization: user-email: tutor1@gmail.com
Content-Type: multipart/form-data
```

#### Delete Course
```http
DELETE /api/courses/:id
Authorization: user-email: tutor1@gmail.com
```

---

### **Enrollment Routes**

#### Enroll in Course
```http
POST /api/enroll
{
  "userEmail": "user@example.com",
  "courseId": 1
}
```

#### Get My Enrollments
```http
GET /api/my-enrollments/:email
Response: Array of enrolled courses with progress
```

#### Mark Course Complete
```http
POST /api/complete-course
{
  "userEmail": "user@example.com",
  "courseId": 1,
  "score": 85
}
```

---

### **Vendor Routes**

#### Find Vendors by Category
```http
GET /api/vendors/match/:category?city=Chennai
Response: Array of vendors with location match scores
```

#### Track Vendor Click
```http
POST /api/vendor/track-click/:id
Response: { success: true }
```

---

### **Feedback Routes**

#### Submit Feedback
```http
POST /api/feedback
{
  "email": "user@example.com",
  "rating": 5,
  "type": "Suggestion",
  "comment": "Great platform!"
}
```

---

### **Admin Routes** (Requires `admin-email: admin@gmail.com`)

#### Get Dashboard Stats
```http
GET /api/admin/stats
Authorization: admin-email: admin@gmail.com
Response: { userCount, courseCount, vendorCount, feedbackCount }
```

#### Get All Users
```http
GET /api/users
Authorization: admin-email: admin@gmail.com
```

#### Get All Vendors
```http
GET /api/admin/vendors
Authorization: admin-email: admin@gmail.com
```

#### Get All Feedback
```http
GET /api/admin/feedback
Authorization: admin-email: admin@gmail.com
```

---

## 🎯 Usage Guide

### **For Students/Learners**
1. Register on the platform
2. Browse available courses on Learn Page
3. Enroll in free or paid courses
4. Watch course videos
5. Complete quizzes
6. Receive certificate upon completion
7. Track progress on dashboard

### **For Tutors/Instructors**
1. Register as a tutor (email: `tutor1@gmail.com` - `tutor50@gmail.com`)
2. Navigate to Course Adder
3. Upload course details, videos, and quizzes
4. Set pricing (Free or Paid with amount)
5. Monitor enrollments
6. Edit/delete courses as needed

### **For Vendors**
1. Register as a vendor
2. Select skill category
3. Set location and contact info
4. View vendor dashboard
5. Track order clicks and analytics

### **For Admin**
1. Login with `admin@gmail.com`
2. Access Admin Dashboard
3. View platform statistics
4. Manage users, vendors, courses, and feedback
5. Control platform content

---

## 🗄️ Database Schema

### **Users Table**
```sql
- id (PK)
- name (STRING)
- email (STRING, UNIQUE)
- password (STRING, hashed)
- city (STRING, default: 'Chennai')
- createdAt, updatedAt
```

### **Courses Table**
```sql
- id (PK)
- title (STRING)
- category (STRING)
- level (STRING)
- price (STRING: 'Free' or amount)
- amount (STRING: course cost)
- image (TEXT: file path)
- videos (TEXT: JSON array of video paths)
- quiz (TEXT: JSON quiz data)
- authorEmail (STRING: tutor's email)
- createdAt, updatedAt
```

### **Enrollments Table**
```sql
- id (PK)
- user_email (STRING, FK)
- course_id (INTEGER, FK)
- status (STRING: 'learning' | 'completed')
- score (INTEGER: 0-100)
- UNIQUE(user_email, course_id)
```

### **Vendors Table**
```sql
- id (PK)
- name (STRING)
- email (STRING, UNIQUE)
- skill_category (ENUM: 7 categories)
- location (STRING)
- phone (STRING)
- products_offered (TEXT)
- order_clicks (INTEGER)
- createdAt, updatedAt
```

### **Feedback Table**
```sql
- id (PK)
- user_email (STRING)
- rating (INTEGER: 1-5)
- type (ENUM: 'Suggestion' | 'Bug Report' | 'Compliment' | 'Other')
- comment (TEXT)
- createdAt, updatedAt
```

---

## 🚀 Future Enhancements

- [ ] Payment gateway integration (Razorpay/Stripe)
- [ ] Video streaming optimization (HLS/DASH)
- [ ] Real-time notifications for new courses
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] AI-powered course recommendations
- [ ] Live class support
- [ ] Peer-to-peer marketplace
- [ ] Certification verification
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Advanced search with filters
- [ ] Social features (comments, ratings, reviews)

---

## 🔒 Security Features

- **Password Encryption**: bcryptjs with 10 salt rounds
- **CORS Protection**: Enabled for cross-origin requests
- **Role-based Access Control**: Admin, Tutor, User, Vendor roles
- **File Upload Limits**: 100MB per file
- **Route Protection**: Protected routes for authenticated users
- **Authorization Headers**: Email-based access control

---

## 🧪 Testing

```bash
# Frontend tests
npm test

# Build validation
npm run build
```

---

## 📂 Configuration Files

### Backend
- **package.json**: Dependencies & scripts
- **.env**: Database credentials & config (not in repo)
- **server.js**: Main application file

### Frontend
- **tailwind.config.js**: Tailwind CSS customization
- **postcss.config.js**: CSS processing
- **package.json**: React dependencies & scripts

---

## 🤝 Contributing

This is a personal full-stack project developed as a learning initiative. Contributions and suggestions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is open source and available under the ISC License.

---

## 👨‍💻 About the Developer

**SkillLaunch** is a comprehensive full-stack web application showcasing:
- Full-stack JavaScript development (MERN stack)
- Database design and optimization
- RESTful API development
- React component architecture
- Real-world business logic implementation
- Authentication & authorization
- File upload handling
- Admin dashboards & analytics

Created as a personal learning project to demonstrate production-ready web development practices.

---

## 📞 Contact & Support

- **GitHub**: [@lourdumary14506-max](https://github.com/lourdumary14506-max)
- **Email**: lourdumary14506@gmail.com
- **GitHub Repository**: [FinalProject](https://github.com/lourdumary14506-max/FinalProject)

Have questions or feedback? Use the Support page in the application to submit feedback!

---

## 🎉 Acknowledgments

- Built with React, Node.js, Express, and MySQL
- Styled with Tailwind CSS
- Designed for modern web standards
- Inspired by real-world startup ecosystems

**Made with ❤️ by a Full-Stack Developer | 2026**

*Last Updated: August 24, 2026*
