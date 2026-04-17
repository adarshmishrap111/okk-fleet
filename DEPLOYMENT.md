# FleetCabs Deployment Guide

## 🚀 Production Deployment Instructions

### Prerequisites
- Node.js 18+
- MySQL 8.0+
- Docker & Docker Compose (recommended)
- SSL Certificate
- Domain name

### Quick Deployment with Docker

1. **Clone and Setup**
```bash
git clone https://github.com/fleetcabs/fleetcabs.git
cd fleetcabs
```

2. **Environment Configuration**
```bash
cp backend/.env.example backend/.env
# Edit .env file with your actual values
```

3. **Deploy with Docker**
```bash
docker-compose up -d
```

4. **Access Your Application**
- Frontend: https://your-domain.com
- Admin Panel: https://your-domain.com/admin.html
- API: https://api.your-domain.com

### Manual Deployment

#### Backend Deployment

1. **Install Dependencies**
```bash
cd backend
npm install
```

2. **Database Setup**
```bash
mysql -u root -p < database.sql
```

3. **Start Backend Server**
```bash
npm start
```

#### Frontend Deployment

1. **Configure Web Server (Nginx)**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/fleetcabs;
    index index.html;
    
    location /api/ {
        proxy_pass http://localhost:3000/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

2. **SSL Setup**
```bash
certbot --nginx -d your-domain.com
```

### Environment Variables

#### Required Variables
```env
# Database
DB_HOST=localhost
DB_USER=fleetcabs
DB_PASSWORD=your_secure_password
DB_NAME=fleetcabs

# JWT
JWT_SECRET=your_super_secure_jwt_secret

# APIs
WEATHER_API_KEY=your_openweathermap_key
GOOGLE_MAPS_API_KEY=your_google_maps_key

# Email
SMTP_HOST=smtp.gmail.com
SMTP_USER=noreply@fleetcabs.com
SMTP_PASS=your_email_password
```

### API Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

#### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user bookings
- `GET /api/bookings/:id` - Get booking details

#### Tracking
- `GET /api/tracking/:vehicleId` - Get vehicle location
- `POST /api/tracking/:vehicleId` - Update vehicle location

#### Fleet Management
- `GET /api/fleet/status` - Get fleet status
- `GET /api/vehicles` - Get all vehicles
- `POST /api/vehicles` - Add new vehicle

#### Emergency
- `POST /api/emergency` - Send emergency alert
- `GET /api/emergency/alerts` - Get active alerts

#### Analytics
- `GET /api/analytics` - Get analytics data
- `GET /api/reports` - Generate reports

### Security Features

1. **JWT Authentication**
2. **Rate Limiting**
3. **CORS Protection**
4. **SQL Injection Prevention**
5. **XSS Protection**
6. **HTTPS Enforcement**

### Monitoring & Logging

#### Log Files
- Application: `/app/logs/app.log`
- Error: `/app/logs/error.log`
- Access: `/app/logs/access.log`

#### Health Checks
- API Health: `GET /api/health`
- Database: Automated connection checks
- Redis: Cache connectivity monitoring

### Backup Strategy

#### Database Backup
```bash
mysqldump -u fleetcabs -p fleetcabs > backup_$(date +%Y%m%d).sql
```

#### Automated Backup (Cron)
```bash
0 2 * * * /path/to/backup-script.sh
```

### Performance Optimization

1. **Database Indexing**
   - Indexes on frequently queried columns
   - Composite indexes for complex queries

2. **Caching**
   - Redis for session storage
   - API response caching
   - Static asset caching

3. **CDN Integration**
   - Static assets via CDN
   - Image optimization

### Scaling Considerations

#### Horizontal Scaling
- Load balancer (Nginx/HAProxy)
- Multiple backend instances
- Database read replicas

#### Vertical Scaling
- CPU/Memory optimization
- Database performance tuning
- Connection pooling

### Maintenance

#### Regular Tasks
- Database maintenance
- Log rotation
- Security updates
- SSL certificate renewal

#### Monitoring Commands
```bash
# Check API status
curl https://api.your-domain.com/health

# Check database
mysql -u fleetcabs -p -e "SELECT 1"

# Check logs
tail -f /app/logs/app.log
```

### Support & Troubleshooting

#### Common Issues

1. **Database Connection Failed**
   - Check database credentials
   - Verify database server is running
   - Check network connectivity

2. **JWT Token Invalid**
   - Verify JWT_SECRET is set
   - Check token expiration
   - Validate token format

3. **API Rate Limiting**
   - Check rate limit configuration
   - Monitor request patterns
   - Implement client-side retry logic

#### Support Contacts
- Technical Support: tech@fleetcabs.com
- Emergency: +91-9876543210
- Documentation: https://docs.fleetcabs.com

### Version History
- v1.0.0 - Initial release with core features
- v1.1.0 - Added live tracking and camera monitoring
- v1.2.0 - Enhanced analytics and reporting
- Current: v1.2.0

---
*For detailed technical documentation, visit: https://docs.fleetcabs.com*