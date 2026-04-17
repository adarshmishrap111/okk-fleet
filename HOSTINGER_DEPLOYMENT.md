# 🚀 FleetCabs Hostinger Deployment Guide

## 📋 **Deployment Structure for Domain**

### **🌐 Public Access URLs:**

```
https://yourdomain.com/                    ✅ Main Website (Everyone)
https://yourdomain.com/login.html          ✅ Multi-Role Login (Everyone)  
https://yourdomain.com/features.html       ✅ Smart Features (Everyone)
```

### **🔐 Protected Dashboard URLs:**

```
https://yourdomain.com/company/dashboard.html     🏢 Company Managers Only
https://yourdomain.com/driver/dashboard.html      🚗 Drivers Only
https://yourdomain.com/passenger/dashboard.html   👤 Passengers/Employees Only
https://yourdomain.com/admin/dashboard.html       🔧 System Admin Only
https://yourdomain.com/master-admin/dashboard.html 👑 Super Admin Only
```

### **🔌 Backend API URLs:**

```
https://yourdomain.com/api/auth/login             🔐 Authentication
https://yourdomain.com/api/companies              🏢 Company Management
https://yourdomain.com/api/vehicles               🚗 Fleet Management
https://yourdomain.com/api/bookings               📋 Booking System
https://yourdomain.com/api/analytics              📊 Analytics Data
```

---

## 🛠️ **Step-by-Step Hostinger Deployment:**

### **STEP 1: Hostinger Setup**

**1.1 Login to Hostinger Control Panel**
- Go to hostinger.com
- Login to your account
- Select your domain

**1.2 Access File Manager**
- Go to "File Manager" in hPanel
- Navigate to `public_html` folder
- Delete default files (if any)

---

### **STEP 2: Upload Frontend Files**

**2.1 Upload Public Files (Root Directory)**
Upload these files to `public_html/`:
```
public_html/
├── index.html              (Main website)
├── login.html              (Multi-role login)
├── features.html           (Smart features)
├── css/                    (All stylesheets)
├── js/                     (All JavaScript files)
└── images/                 (Team photos & assets)
```

**2.2 Upload Protected Dashboards**
Create subdirectories and upload:
```
public_html/
├── company/
│   └── dashboard.html      (Company manager dashboard)
├── driver/
│   └── dashboard.html      (Driver dashboard)
├── passenger/
│   └── dashboard.html      (Passenger dashboard)
├── admin/
│   └── dashboard.html      (Admin dashboard)
└── master-admin/
    └── dashboard.html      (Master admin dashboard)
```

---

### **STEP 3: Backend Deployment**

**3.1 Enable Node.js Support**
- In hPanel, go to "Advanced" → "Node.js"
- Create new Node.js app
- Select Node.js version (16.x or higher)
- Set app root to `/public_html/api`

**3.2 Upload Backend Files**
Upload to `public_html/api/`:
```
public_html/api/
├── server.js               (Main server file)
├── package.json            (Dependencies)
├── .env                    (Environment variables)
├── uploads/                (File upload directory)
└── logs/                   (Application logs)
```

**3.3 Install Dependencies**
- In Node.js app terminal, run:
```bash
npm install
```

---

### **STEP 4: Database Setup**

**4.1 Create MySQL Database**
- In hPanel, go to "Databases" → "MySQL Databases"
- Create new database: `fleetcabs_db`
- Create database user with all privileges
- Note database credentials

**4.2 Import Database Schema**
- Go to "phpMyAdmin"
- Select your database
- Import `database.sql` file
- Verify all tables are created

**4.3 Update Environment Variables**
Create `.env` file in `/public_html/api/`:
```env
NODE_ENV=production
PORT=3000
DB_HOST=localhost
DB_NAME=your_db_name
DB_USER=your_db_user
DB_PASSWORD=your_db_password
JWT_SECRET=your_jwt_secret_key
```

---

### **STEP 5: Configure Access Control**

**5.1 Create .htaccess Files**

**For Root Directory (`public_html/.htaccess`):**
```apache
# Enable compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript
</IfModule>

# Cache static files
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
    ExpiresByType image/png "access plus 1 month"
    ExpiresByType image/jpg "access plus 1 month"
    ExpiresByType image/jpeg "access plus 1 month"
</IfModule>

# API routing
RewriteEngine On
RewriteRule ^api/(.*)$ /api/server.js [L,QSA]

# Security headers
Header always set X-Content-Type-Options nosniff
Header always set X-Frame-Options DENY
Header always set X-XSS-Protection "1; mode=block"
```

**5.2 Optional: Password Protect Admin Areas**
For extra security, password protect admin directories:
- Create `.htaccess` in `/public_html/master-admin/`
- Add basic authentication

---

### **STEP 6: Start Node.js Application**

**6.1 Start the Server**
- In hPanel Node.js section
- Start your application
- Verify it's running on specified port

**6.2 Test API Endpoints**
Test these URLs:
```
https://yourdomain.com/api/health
https://yourdomain.com/api/companies
```

---

## 🎯 **Access Guide for Different Users:**

### **👥 For General Public:**
- **Website**: https://yourdomain.com/
- **Login Portal**: https://yourdomain.com/login.html
- **Features**: https://yourdomain.com/features.html

### **🏢 For Company Managers:**
1. Go to: https://yourdomain.com/login.html
2. Select "Company Manager" tab
3. Login with company credentials
4. Redirected to: https://yourdomain.com/company/dashboard.html

### **🚗 For Drivers:**
1. Go to: https://yourdomain.com/login.html
2. Select "Driver" tab
3. Login with driver code
4. Redirected to: https://yourdomain.com/driver/dashboard.html

### **👤 For Passengers/Employees:**
1. Go to: https://yourdomain.com/login.html
2. Select "Passenger" tab
3. Login with employee ID
4. Redirected to: https://yourdomain.com/passenger/dashboard.html

### **🔧 For System Admin:**
1. Go to: https://yourdomain.com/login.html
2. Select "Admin" tab
3. Login with admin credentials
4. Redirected to: https://yourdomain.com/admin/dashboard.html

### **👑 For Master Admin:**
1. Direct URL: https://yourdomain.com/master-admin/dashboard.html
2. Login with super admin credentials
3. Security code required

---

## 🔒 **Security Recommendations:**

### **Authentication Flow:**
1. All users start at public login page
2. Authentication happens via API
3. JWT tokens issued for session management
4. Role-based redirects to appropriate dashboards
5. Protected routes check authentication

### **File Permissions:**
```
public_html/                755
├── index.html             644
├── login.html             644
├── css/                   755
├── js/                    755
├── images/                755
├── company/               750 (restricted)
├── driver/                750 (restricted)
├── passenger/             750 (restricted)
├── admin/                 700 (highly restricted)
├── master-admin/          700 (highly restricted)
└── api/                   750 (restricted)
```

---

## 📊 **Performance Optimization:**

### **Frontend Optimization:**
- ✅ CSS/JS minification
- ✅ Image compression
- ✅ Browser caching
- ✅ GZIP compression

### **Backend Optimization:**
- ✅ Database connection pooling
- ✅ API response caching
- ✅ Error logging
- ✅ Request rate limiting

---

## 🔗 **Final URLs Structure:**

```
🌐 Public Access:
https://yourdomain.com/                    (Marketing Website)
https://yourdomain.com/login.html          (Universal Login)
https://yourdomain.com/features.html       (Feature Showcase)

🔐 Company Manager:
https://yourdomain.com/company/dashboard.html

🚗 Driver Portal:
https://yourdomain.com/driver/dashboard.html

👤 Passenger Portal:
https://yourdomain.com/passenger/dashboard.html

🔧 Admin Portal:
https://yourdomain.com/admin/dashboard.html

👑 Master Admin:
https://yourdomain.com/master-admin/dashboard.html

🔌 API Endpoints:
https://yourdomain.com/api/*
```

---

## ✅ **Deployment Checklist:**

- [ ] Upload all frontend files
- [ ] Create directory structure
- [ ] Configure Node.js app
- [ ] Upload backend files
- [ ] Create MySQL database
- [ ] Import database schema
- [ ] Configure environment variables
- [ ] Set file permissions
- [ ] Start Node.js application
- [ ] Test all user flows
- [ ] Configure SSL certificate
- [ ] Set up domain DNS
- [ ] Test API endpoints
- [ ] Verify authentication
- [ ] Check mobile responsiveness

**🎉 Your FleetCabs system will be LIVE!**