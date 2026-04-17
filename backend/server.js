const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Database connection
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'fleetcabs',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

const pool = mysql.createPool(dbConfig);

// JWT middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid token' });
        }
        req.user = user;
        next();
    });
};

// Routes

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Authentication routes
app.post('/api/auth/register', async (req, res) => {
    try {
        const { name, email, phone, password, role = 'customer', company_id } = req.body;
        
        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);
        
        const [result] = await pool.execute(
            'INSERT INTO users (name, email, phone, password_hash, role, company_id) VALUES (?, ?, ?, ?, ?, ?)',
            [name, email, phone, passwordHash, role, company_id]
        );
        
        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            userId: result.insertId
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Registration failed' });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const [users] = await pool.execute(
            'SELECT * FROM users WHERE email = ? AND is_active = true',
            [email]
        );
        
        if (users.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        const user = users[0];
        const isValidPassword = await bcrypt.compare(password, user.password_hash);
        
        if (!isValidPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        const token = jwt.sign(
            { userId: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '24h' }
        );
        
        res.json({
            success: true,
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// Booking routes
app.post('/api/bookings', authenticateToken, async (req, res) => {
    try {
        const {
            company_id,
            pickup_location,
            pickup_latitude,
            pickup_longitude,
            drop_location,
            drop_latitude,
            drop_longitude,
            scheduled_pickup_time,
            passenger_count,
            service_type,
            special_requirements
        } = req.body;
        
        // Generate booking reference
        const bookingReference = 'FB' + Date.now().toString().slice(-8);
        
        const [result] = await pool.execute(
            `INSERT INTO bookings (
                booking_reference, customer_id, company_id, pickup_location, 
                pickup_latitude, pickup_longitude, drop_location, drop_latitude, 
                drop_longitude, scheduled_pickup_time, passenger_count, 
                service_type, special_requirements
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                bookingReference, req.user.userId, company_id, pickup_location,
                pickup_latitude, pickup_longitude, drop_location, drop_latitude,
                drop_longitude, scheduled_pickup_time, passenger_count,
                service_type, special_requirements
            ]
        );
        
        res.status(201).json({
            success: true,
            bookingId: result.insertId,
            bookingReference,
            message: 'Booking created successfully'
        });
    } catch (error) {
        console.error('Booking creation error:', error);
        res.status(500).json({ error: 'Booking creation failed' });
    }
});

app.get('/api/bookings', authenticateToken, async (req, res) => {
    try {
        const [bookings] = await pool.execute(
            `SELECT b.*, c.name as company_name, v.vehicle_number, u.name as driver_name
             FROM bookings b
             LEFT JOIN companies c ON b.company_id = c.id
             LEFT JOIN vehicles v ON b.vehicle_id = v.id
             LEFT JOIN users u ON b.driver_id = u.id
             WHERE b.customer_id = ?
             ORDER BY b.created_at DESC`,
            [req.user.userId]
        );
        
        res.json({ success: true, bookings });
    } catch (error) {
        console.error('Bookings fetch error:', error);
        res.status(500).json({ error: 'Failed to fetch bookings' });
    }
});

// Vehicle tracking routes
app.get('/api/tracking/:vehicleId', authenticateToken, async (req, res) => {
    try {
        const { vehicleId } = req.params;
        
        const [trackingData] = await pool.execute(
            `SELECT vt.*, v.vehicle_number, u.name as driver_name
             FROM vehicle_tracking vt
             JOIN vehicles v ON vt.vehicle_id = v.id
             LEFT JOIN users u ON v.driver_id = u.id
             WHERE vt.vehicle_id = ?
             ORDER BY vt.timestamp DESC
             LIMIT 1`,
            [vehicleId]
        );
        
        if (trackingData.length === 0) {
            return res.status(404).json({ error: 'Vehicle not found' });
        }
        
        res.json({ success: true, data: trackingData[0] });
    } catch (error) {
        console.error('Tracking fetch error:', error);
        res.status(500).json({ error: 'Tracking data unavailable' });
    }
});

app.post('/api/tracking/:vehicleId', authenticateToken, async (req, res) => {
    try {
        const { vehicleId } = req.params;
        const { latitude, longitude, speed, heading, altitude, accuracy } = req.body;
        
        await pool.execute(
            `INSERT INTO vehicle_tracking 
             (vehicle_id, latitude, longitude, speed, heading, altitude, accuracy)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [vehicleId, latitude, longitude, speed, heading, altitude, accuracy]
        );
        
        res.json({ success: true, message: 'Location updated successfully' });
    } catch (error) {
        console.error('Location update error:', error);
        res.status(500).json({ error: 'Location update failed' });
    }
});

// Camera monitoring routes
app.get('/api/camera/:vehicleId', authenticateToken, async (req, res) => {
    try {
        const { vehicleId } = req.params;
        
        const [cameras] = await pool.execute(
            'SELECT * FROM vehicle_cameras WHERE vehicle_id = ? AND is_online = true',
            [vehicleId]
        );
        
        res.json({ success: true, cameras });
    } catch (error) {
        console.error('Camera fetch error:', error);
        res.status(500).json({ error: 'Camera data unavailable' });
    }
});

// Emergency alert routes
app.post('/api/emergency', authenticateToken, async (req, res) => {
    try {
        const { vehicle_id, booking_id, alert_type, latitude, longitude, description } = req.body;
        
        const [result] = await pool.execute(
            `INSERT INTO emergency_alerts 
             (vehicle_id, booking_id, alert_type, latitude, longitude, description)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [vehicle_id, booking_id, alert_type, latitude, longitude, description]
        );
        
        // Here you would typically send notifications to relevant parties
        // e.g., SMS, push notifications, email alerts
        
        res.json({
            success: true,
            alertId: result.insertId,
            message: 'Emergency alert sent successfully'
        });
    } catch (error) {
        console.error('Emergency alert error:', error);
        res.status(500).json({ error: 'Emergency alert failed' });
    }
});

// Fleet management routes
app.get('/api/fleet/status', authenticateToken, async (req, res) => {
    try {
        const [fleetStatus] = await pool.execute('SELECT * FROM fleet_status');
        const [activeBookings] = await pool.execute(
            'SELECT COUNT(*) as ongoing_trips FROM bookings WHERE status = "in_progress"'
        );
        
        res.json({
            success: true,
            ...fleetStatus[0],
            ongoingTrips: activeBookings[0].ongoing_trips
        });
    } catch (error) {
        console.error('Fleet status error:', error);
        res.status(500).json({ error: 'Fleet status unavailable' });
    }
});

// Analytics routes
app.get('/api/analytics', authenticateToken, async (req, res) => {
    try {
        const { from, to } = req.query;
        
        const [analytics] = await pool.execute(
            `SELECT 
                SUM(total_bookings) as total_bookings,
                SUM(completed_trips) as completed_trips,
                SUM(total_revenue) as revenue,
                AVG(customer_rating) as customer_satisfaction,
                SUM(fuel_consumption) as fuel_consumption,
                SUM(carbon_footprint) as carbon_footprint
             FROM analytics_data 
             WHERE date BETWEEN ? AND ?`,
            [from, to]
        );
        
        res.json({ success: true, data: analytics[0] });
    } catch (error) {
        console.error('Analytics error:', error);
        res.status(500).json({ error: 'Analytics data unavailable' });
    }
});

// Weather integration
app.get('/api/weather/:location', async (req, res) => {
    try {
        const { location } = req.params;
        const weatherApiKey = process.env.WEATHER_API_KEY;
        
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${weatherApiKey}&units=metric`
        );
        
        if (!response.ok) {
            throw new Error('Weather API error');
        }
        
        const data = await response.json();
        
        // Store weather data in database
        await pool.execute(
            `INSERT INTO weather_data 
             (location, latitude, longitude, temperature, humidity, wind_speed, weather_condition, description)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                location,
                data.coord.lat,
                data.coord.lon,
                data.main.temp,
                data.main.humidity,
                data.wind.speed,
                data.weather[0].main,
                data.weather[0].description
            ]
        );
        
        res.json({
            success: true,
            temperature: Math.round(data.main.temp),
            condition: data.weather[0].main,
            description: data.weather[0].description,
            humidity: data.main.humidity,
            windSpeed: data.wind.speed
        });
    } catch (error) {
        console.error('Weather error:', error);
        res.json({
            success: false,
            temperature: 25,
            condition: 'Clear',
            description: 'Weather data unavailable'
        });
    }
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Server error:', error);
    res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
    console.log(`FleetCabs API server running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;