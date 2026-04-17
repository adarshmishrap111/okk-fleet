# FleetCabs - Complete Multi-Company Fleet Management System

## 🚀 Overview

FleetCabs is a comprehensive, enterprise-grade fleet management solution designed for companies providing employee transportation services. The system supports multiple companies with role-based access control, real-time tracking, and advanced analytics.

## ✨ Key Features

### 🏢 Multi-Company Architecture
- **Company Isolation**: Each company has separate data and access
- **Role-Based Dashboards**: Customized interfaces for different user types
- **Scalable Design**: Supports unlimited companies and users

### 👥 Four Distinct User Roles

1. **Company Managers** - Complete fleet oversight and management
2. **Drivers** - Route assignments, navigation, and passenger communication
3. **Passengers** - Ride booking, live tracking, and status updates
4. **Master Admin** - System-wide administration and multi-company management

### 🚗 Advanced Fleet Management
- Real-time GPS tracking of all vehicles
- Intelligent route optimization and planning
- Driver assignment and performance monitoring
- Comprehensive passenger management
- Maintenance scheduling and alerts

### 📊 Smart Analytics & Reporting
- Usage statistics and performance metrics
- Cost analysis and ROI calculations
- Route efficiency optimization
- Custom reporting dashboard

### 🤖 AI-Powered Features
- Predictive route optimization
- Intelligent driver assignment
- Voice assistant integration
- Automated maintenance scheduling
- Smart passenger matching

### 📱 Modern User Experience
- Responsive design for all screen sizes
- Progressive Web App capabilities
- Offline functionality support
- Real-time notifications
- Modern, intuitive interfaces

## 🏗️ System Architecture

### Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript ES6
- **Backend**: Node.js, Express.js
- **Database**: MySQL with optimized schemas
- **Authentication**: JWT token-based security
- **Real-time**: WebSocket connections
- **Deployment**: Docker containerization

### Project Structure
```
FleetCabs/
├── 🌐 Frontend Applications
│   ├── index.html                  # Main landing page with company showcase
│   ├── company-login.html          # Multi-role authentication portal
│   ├── company-dashboard.html      # Manager fleet management interface
│   ├── driver-dashboard.html       # Driver route and navigation interface
│   ├── passenger-dashboard.html    # Employee ride booking and tracking
│   ├── master-admin.html          # System administration console
│   ├── admin.html                 # Legacy admin interface
│   ├── smart-features.html        # AI/IoT features showcase
│   └── iot-dashboard.html         # IoT monitoring dashboard
│
├── 🎨 Stylesheets
│   ├── css/style.css              # Main website styling with orange theme
│   ├── css/login.css              # Authentication portal styles
│   ├── css/dashboard.css          # Company manager dashboard styles
│   ├── css/driver-dashboard.css   # Driver interface styles
│   ├── css/passenger-dashboard.css # Passenger interface styles
│   ├── css/master-admin.css       # Master admin console styles
│   ├── css/admin.css              # Legacy admin styles
│   └── css/smart-features.css     # Smart features page styles
│
├── ⚡ JavaScript Applications
│   ├── js/script.js               # Main website functionality
│   ├── js/login.js                # Multi-role authentication system
│   ├── js/company-dashboard.js    # Manager dashboard logic
│   ├── js/driver-dashboard.js     # Driver interface functionality
│   ├── js/passenger-dashboard.js  # Passenger interface logic
│   ├── js/master-admin.js         # System administration functionality
│   ├── js/admin.js                # Legacy admin functionality
│   └── js/smart-features.js       # Smart features demonstrations
│
├── 🔧 Backend Services
│   ├── server.js                  # Main Node.js application server
│   ├── api.js                     # RESTful API endpoints
│   └── database.sql               # Complete database schema
│
├── 🐳 Deployment Configuration
│   ├── Dockerfile                 # Docker container configuration
│   ├── docker-compose.yml         # Multi-service deployment setup
│   └── DEPLOYMENT.md              # Detailed deployment instructions
│
└── 📚 Documentation
    ├── README.md                  # Complete system documentation
    └── .github/copilot-instructions.md # Development guidelines
```

## 🚀 Quick Start Guide

### Prerequisites
- Node.js 16+ and npm
- MySQL 8.0+
- Modern web browser
- Git

### Installation Steps

1. **Clone the Repository**
```bash
git clone <repository-url>
cd saipooja
```

2. **Install Dependencies**
```bash
npm install
```

3. **Database Setup**
```bash
# Create database
mysql -u root -p -e "CREATE DATABASE fleetcabs;"

# Import schema
mysql -u root -p fleetcabs < database.sql
```

4. **Environment Configuration**
```bash
# Copy environment template
cp .env.example .env

# Edit configuration
nano .env
```

5. **Start Application**
```bash
# Development mode
npm run dev

# Production mode
npm start
```

6. **Access the Application**
- Main Website: `http://localhost:3000`
- Login Portal: `http://localhost:3000/company-login.html`

## 🔐 Demo Credentials

### Company Manager Access
- **Company ID**: `TECH001`
- **Email**: `manager@techsolutions.com`
- **Password**: `manager123`
- **Access**: Complete fleet management, analytics, and reporting

### Driver Access
- **Driver Code**: `DR001`
- **Password**: `driver123`
- **Access**: Route assignments, passenger management, navigation

### Passenger Access
- **Employee ID**: `EMP001`
- **Email**: `john@techsolutions.com`
- **Password**: `pass123`
- **Access**: Ride booking, live tracking, ride history

### Master Admin Access
- **Username**: `superadmin`
- **Password**: `admin123`
- **Security Code**: `FLEET2024`
- **Access**: System-wide administration, multi-company management

## 📊 Dashboard Features

### 🏢 Company Manager Dashboard
- **Fleet Overview**: Real-time vehicle status and locations
- **Driver Management**: Assignment, performance tracking, ratings
- **Passenger Management**: Employee profiles, route assignments
- **Route Planning**: Intelligent route optimization and scheduling
- **Analytics**: Comprehensive reporting and insights
- **Billing**: Cost tracking and invoice generation

### 🚗 Driver Dashboard  
- **Daily Assignments**: Route details and passenger lists
- **Live Navigation**: GPS-guided routing with real-time updates
- **Passenger Communication**: Direct calling and messaging
- **Status Updates**: Route progress and arrival notifications
- **Performance Metrics**: Trip history and ratings
- **Emergency Features**: Quick access to support and emergency contacts

### 👤 Passenger Dashboard
- **Ride Booking**: Schedule pickups and drops with preferences
- **Live Tracking**: Real-time driver location and ETA
- **Ride History**: Complete trip records and ratings
- **Communication**: Direct contact with assigned driver
- **Emergency Features**: Safety alerts and emergency contacts
- **Schedule Management**: View and modify regular commute times

### 👑 Master Admin Dashboard
- **System Overview**: Global statistics and health monitoring
- **Company Management**: Add, edit, and monitor all companies
- **User Administration**: Manage users across all companies
- **Global Fleet View**: System-wide vehicle tracking and analytics
- **Billing Management**: Revenue tracking and invoice generation
- **System Settings**: Configuration and maintenance tools
- **Audit Logs**: Complete system activity logging

## 🔧 API Documentation

### Authentication Endpoints
```
POST   /api/auth/login           # Multi-role user authentication
POST   /api/auth/logout          # Secure logout with token invalidation
POST   /api/auth/refresh         # JWT token refresh
GET    /api/auth/profile         # Get current user profile
```

### Company Management
```
GET    /api/companies            # List all companies (admin only)
POST   /api/companies            # Create new company
GET    /api/companies/:id        # Get company details
PUT    /api/companies/:id        # Update company information
DELETE /api/companies/:id        # Delete company (cascade)
GET    /api/companies/:id/stats  # Company statistics
```

### Fleet Management
```
GET    /api/vehicles             # List vehicles (filtered by company)
POST   /api/vehicles             # Add new vehicle
GET    /api/vehicles/:id         # Get vehicle details
PUT    /api/vehicles/:id         # Update vehicle information
DELETE /api/vehicles/:id         # Remove vehicle
GET    /api/vehicles/:id/location # Real-time GPS location
PUT    /api/vehicles/:id/status  # Update vehicle status
GET    /api/vehicles/:id/history # Vehicle trip history
```

### User Management
```
GET    /api/users                # List users (role-based filtering)
POST   /api/users                # Create new user
GET    /api/users/:id            # Get user profile
PUT    /api/users/:id            # Update user information
DELETE /api/users/:id            # Delete user account
PUT    /api/users/:id/role       # Update user role
GET    /api/users/:id/activity   # User activity log
```

### Booking & Trip Management
```
GET    /api/bookings             # List bookings (user-specific)
POST   /api/bookings             # Create new booking
GET    /api/bookings/:id         # Get booking details
PUT    /api/bookings/:id         # Update booking
DELETE /api/bookings/:id         # Cancel booking
GET    /api/bookings/:id/track   # Live tracking
POST   /api/bookings/:id/rate    # Rate completed trip
```

### Analytics & Reporting
```
GET    /api/analytics/dashboard  # Dashboard statistics
GET    /api/analytics/usage      # Usage analytics
GET    /api/analytics/performance # Performance metrics
GET    /api/analytics/costs      # Cost analysis
GET    /api/reports/generate     # Generate custom reports
```

## 🚀 Deployment Options

### Docker Deployment (Recommended)
```bash
# Using Docker Compose
docker-compose up -d

# Access application at http://localhost:8080
```

### Manual Deployment
```bash
# Build for production
npm run build

# Start production server
NODE_ENV=production npm start
```

### Cloud Deployment
- **AWS**: ECS/EKS with RDS
- **Azure**: App Service with Azure Database
- **Google Cloud**: Cloud Run with Cloud SQL
- **Heroku**: App with ClearDB MySQL

## 🛡️ Security Features

- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access Control**: Granular permissions system
- **Data Encryption**: Sensitive data encryption at rest
- **API Rate Limiting**: Protection against abuse
- **Input Validation**: Comprehensive data sanitization
- **CORS Configuration**: Cross-origin request security
- **Session Management**: Secure session handling
- **Audit Logging**: Complete activity tracking

## 🔄 System Integrations

### Third-Party Services
- **Google Maps API**: Real-time mapping and routing
- **SMS Gateway**: Automated notifications
- **Email Service**: System communications
- **Payment Gateway**: Billing and payments
- **GPS Tracking**: Vehicle location services

### IoT Integrations
- Vehicle diagnostics sensors
- Fuel monitoring systems
- Driver behavior analytics
- Environmental monitoring
- Maintenance prediction systems

## 📈 Performance Optimization

- **Database Indexing**: Optimized query performance
- **Caching Strategy**: Redis for session and data caching
- **CDN Integration**: Static asset optimization
- **Lazy Loading**: Efficient resource loading
- **Database Connection Pooling**: Optimized connections
- **Compression**: Gzip response compression

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run integration tests
npm run test:integration

# Run end-to-end tests
npm run test:e2e

# Generate coverage report
npm run test:coverage
```

## 📞 Support & Contact

- **Email**: support@fleetcabs.com
- **Documentation**: [Project Wiki](https://github.com/fleetcabs/docs)
- **Issues**: [GitHub Issues](https://github.com/fleetcabs/issues)
- **Discussions**: [GitHub Discussions](https://github.com/fleetcabs/discussions)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🏆 Changelog

### Version 2.0.0 (Current)
- ✅ Complete multi-company architecture
- ✅ Four distinct role-based dashboards
- ✅ Real-time GPS tracking and navigation
- ✅ Advanced analytics and reporting
- ✅ Mobile-responsive design
- ✅ AI-powered smart features
- ✅ IoT integration capabilities
- ✅ Comprehensive API documentation
- ✅ Docker deployment configuration

### Version 1.0.0
- ✅ Basic fleet management system
- ✅ Single company support
- ✅ Basic user authentication
- ✅ Simple reporting features

---

## 🌟 Features in Development

- **Mobile Apps**: Native iOS and Android applications
- **Advanced AI**: Machine learning for route optimization
- **Blockchain Integration**: Secure transaction recording
- **Voice Commands**: Natural language processing
- **Augmented Reality**: AR navigation for drivers
- **Predictive Analytics**: Advanced forecasting capabilities

---

**FleetCabs** - Revolutionizing Employee Transportation Management

*Built with ❤️ for modern enterprises*