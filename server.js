const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Serve static files from the root directory
app.use(express.static('.'));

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

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'fleetcabs_super_secret_key_2024';

// File upload configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = 'uploads/';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        
        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Only images and documents are allowed!'));
        }
    }
});

// Authentication middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
};

// Database initialization
async function initDatabase() {
    try {
        const connection = await pool.getConnection();
        console.log('Database connected successfully');
        connection.release();
    } catch (error) {
        console.error('Database connection failed:', error.message);
        process.exit(1);
    }
}

// Routes

// Health check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'healthy', 
        timestamp: new Date().toISOString(),
        version: '2.0.0'
    });
});

// Authentication routes
app.post('/api/auth/login', async (req, res) => {
    try {
        const { userType, email, password, companyId, driverId, employeeId, username, securityCode } = req.body;

        let query = '';
        let params = [];
        let user = null;

        switch (userType) {
            case 'manager':
                query = 'SELECT * FROM companies WHERE company_id = ? AND email = ?';
                params = [companyId, email];
                break;
            case 'driver':
                query = 'SELECT * FROM drivers WHERE driver_code = ?';
                params = [driverId];
                break;
            case 'passenger':
                query = 'SELECT * FROM passengers WHERE employee_id = ? AND email = ?';
                params = [employeeId, email];
                break;
            case 'admin':
                query = 'SELECT * FROM system_admins WHERE username = ? AND security_code = ?';
                params = [username, securityCode];
                break;
            default:
                return res.status(400).json({ error: 'Invalid user type' });
        }

        const [rows] = await pool.execute(query, params);
        user = rows[0];

        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Verify password (except for admin with security code)
        if (userType !== 'admin') {
            const isValidPassword = await bcrypt.compare(password, user.password);
            if (!isValidPassword) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }
        }

        // Generate JWT token
        const token = jwt.sign(
            { 
                id: user.id || user.company_id || user.driver_id || user.employee_id || user.admin_id,
                userType: userType,
                companyId: user.company_id || null
            },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        // Update last login
        const updateQuery = `UPDATE ${userType === 'manager' ? 'companies' : 
                                   userType === 'driver' ? 'drivers' : 
                                   userType === 'passenger' ? 'passengers' : 'system_admins'} 
                           SET last_login = NOW() WHERE ${userType === 'manager' ? 'company_id' : 
                                                       userType === 'driver' ? 'driver_code' : 
                                                       userType === 'passenger' ? 'employee_id' : 'username'} = ?`;
        await pool.execute(updateQuery, [userType === 'manager' ? companyId : 
                                       userType === 'driver' ? driverId : 
                                       userType === 'passenger' ? employeeId : username]);

        res.json({
            token,
            user: {
                id: user.id || user.company_id || user.driver_id || user.employee_id || user.admin_id,
                name: user.company_name || user.driver_name || user.passenger_name || user.admin_name,
                email: user.email,
                userType: userType,
                companyId: user.company_id
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/auth/logout', authenticateToken, async (req, res) => {
    try {
        // In a real implementation, you might want to blacklist the token
        res.json({ message: 'Logged out successfully' });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/api/auth/profile', authenticateToken, async (req, res) => {
    try {
        const { id, userType } = req.user;
        
        let query = '';
        let tableName = '';
        let idField = '';

        switch (userType) {
            case 'manager':
                tableName = 'companies';
                idField = 'company_id';
                break;
            case 'driver':
                tableName = 'drivers';
                idField = 'driver_id';
                break;
            case 'passenger':
                tableName = 'passengers';
                idField = 'passenger_id';
                break;
            case 'admin':
                tableName = 'system_admins';
                idField = 'admin_id';
                break;
        }

        query = `SELECT * FROM ${tableName} WHERE ${idField} = ?`;
        const [rows] = await pool.execute(query, [id]);

        if (rows.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        const user = rows[0];
        delete user.password; // Remove password from response

        res.json({ user });

    } catch (error) {
        console.error('Profile error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Company Management
app.get('/api/companies', authenticateToken, async (req, res) => {
    try {
        let query = 'SELECT * FROM companies';
        const params = [];

        // If not admin, filter by company
        if (req.user.userType !== 'admin' && req.user.companyId) {
            query += ' WHERE company_id = ?';
            params.push(req.user.companyId);
        }

        const [rows] = await pool.execute(query, params);
        res.json(rows);

    } catch (error) {
        console.error('Companies fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/companies', authenticateToken, async (req, res) => {
    try {
        if (req.user.userType !== 'admin') {
            return res.status(403).json({ error: 'Admin access required' });
        }

        const { company_name, email, phone, address, contact_person } = req.body;
        const hashedPassword = await bcrypt.hash('company123', 10); // Default password

        const query = `INSERT INTO companies (company_name, email, phone, address, contact_person, password, created_at) 
                      VALUES (?, ?, ?, ?, ?, ?, NOW())`;
        
        const [result] = await pool.execute(query, [company_name, email, phone, address, contact_person, hashedPassword]);

        res.status(201).json({ 
            id: result.insertId, 
            message: 'Company created successfully',
            company_id: `COMP${String(result.insertId).padStart(3, '0')}`
        });

    } catch (error) {
        console.error('Company creation error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Vehicle Management
app.get('/api/vehicles', authenticateToken, async (req, res) => {
    try {
        let query = `SELECT v.*, d.driver_name, d.phone as driver_phone 
                    FROM vehicles v 
                    LEFT JOIN drivers d ON v.assigned_driver = d.driver_id`;
        const params = [];

        if (req.user.userType !== 'admin') {
            query += ' WHERE v.company_id = ?';
            params.push(req.user.companyId);
        }

        const [rows] = await pool.execute(query, params);
        res.json(rows);

    } catch (error) {
        console.error('Vehicles fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/vehicles', authenticateToken, async (req, res) => {
    try {
        const { vehicle_number, vehicle_type, capacity, assigned_driver } = req.body;
        const companyId = req.user.userType === 'admin' ? req.body.company_id : req.user.companyId;

        const query = `INSERT INTO vehicles (vehicle_number, vehicle_type, capacity, assigned_driver, company_id, status, created_at) 
                      VALUES (?, ?, ?, ?, ?, 'available', NOW())`;
        
        const [result] = await pool.execute(query, [vehicle_number, vehicle_type, capacity, assigned_driver, companyId]);

        res.status(201).json({ 
            id: result.insertId, 
            message: 'Vehicle added successfully' 
        });

    } catch (error) {
        console.error('Vehicle creation error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/api/vehicles/:id/location', authenticateToken, async (req, res) => {
    try {
        const vehicleId = req.params.id;
        
        // Simulate real-time GPS data
        const locations = [
            { lat: 12.9716, lng: 77.5946, address: 'Bangalore, Electronic City' },
            { lat: 28.5355, lng: 77.3910, address: 'Noida, Sector 18' },
            { lat: 28.4595, lng: 77.0266, address: 'Gurgaon, Cyber City' }
        ];
        
        const randomLocation = locations[Math.floor(Math.random() * locations.length)];
        
        res.json({
            vehicle_id: vehicleId,
            latitude: randomLocation.lat + (Math.random() - 0.5) * 0.01,
            longitude: randomLocation.lng + (Math.random() - 0.5) * 0.01,
            address: randomLocation.address,
            speed: Math.floor(Math.random() * 60) + 10,
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('Location fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Driver Management
app.get('/api/drivers', authenticateToken, async (req, res) => {
    try {
        let query = 'SELECT * FROM drivers';
        const params = [];

        if (req.user.userType !== 'admin') {
            query += ' WHERE company_id = ?';
            params.push(req.user.companyId);
        }

        const [rows] = await pool.execute(query, params);
        res.json(rows);

    } catch (error) {
        console.error('Drivers fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/drivers', authenticateToken, async (req, res) => {
    try {
        const { driver_name, phone, license_number, email } = req.body;
        const companyId = req.user.userType === 'admin' ? req.body.company_id : req.user.companyId;
        const hashedPassword = await bcrypt.hash('driver123', 10);
        
        // Generate driver code
        const driverCode = `DR${String(Date.now()).slice(-6)}`;

        const query = `INSERT INTO drivers (driver_code, driver_name, phone, license_number, email, password, company_id, status, created_at) 
                      VALUES (?, ?, ?, ?, ?, ?, ?, 'available', NOW())`;
        
        const [result] = await pool.execute(query, [driverCode, driver_name, phone, license_number, email, hashedPassword, companyId]);

        res.status(201).json({ 
            id: result.insertId, 
            driver_code: driverCode,
            message: 'Driver added successfully' 
        });

    } catch (error) {
        console.error('Driver creation error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Passenger Management
app.get('/api/passengers', authenticateToken, async (req, res) => {
    try {
        let query = 'SELECT * FROM passengers';
        const params = [];

        if (req.user.userType !== 'admin') {
            query += ' WHERE company_id = ?';
            params.push(req.user.companyId);
        }

        const [rows] = await pool.execute(query, params);
        res.json(rows);

    } catch (error) {
        console.error('Passengers fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/passengers', authenticateToken, async (req, res) => {
    try {
        const { passenger_name, employee_id, email, phone, pickup_address, drop_address } = req.body;
        const companyId = req.user.userType === 'admin' ? req.body.company_id : req.user.companyId;
        const hashedPassword = await bcrypt.hash('pass123', 10);

        const query = `INSERT INTO passengers (employee_id, passenger_name, email, phone, pickup_address, drop_address, password, company_id, created_at) 
                      VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())`;
        
        const [result] = await pool.execute(query, [employee_id, passenger_name, email, phone, pickup_address, drop_address, hashedPassword, companyId]);

        res.status(201).json({ 
            id: result.insertId, 
            message: 'Passenger added successfully' 
        });

    } catch (error) {
        console.error('Passenger creation error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Booking Management
app.get('/api/bookings', authenticateToken, async (req, res) => {
    try {
        let query = `SELECT b.*, p.passenger_name, p.employee_id, v.vehicle_number, d.driver_name 
                    FROM bookings b 
                    LEFT JOIN passengers p ON b.passenger_id = p.passenger_id 
                    LEFT JOIN vehicles v ON b.vehicle_id = v.vehicle_id 
                    LEFT JOIN drivers d ON b.driver_id = d.driver_id`;
        const params = [];

        if (req.user.userType === 'passenger') {
            query += ' WHERE b.passenger_id = ?';
            params.push(req.user.id);
        } else if (req.user.userType === 'driver') {
            query += ' WHERE b.driver_id = ?';
            params.push(req.user.id);
        } else if (req.user.userType === 'manager') {
            query += ' WHERE b.company_id = ?';
            params.push(req.user.companyId);
        }

        query += ' ORDER BY b.booking_date DESC, b.pickup_time DESC';

        const [rows] = await pool.execute(query, params);
        res.json(rows);

    } catch (error) {
        console.error('Bookings fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/bookings', authenticateToken, async (req, res) => {
    try {
        const { pickup_address, drop_address, booking_date, pickup_time, ride_type, special_instructions } = req.body;
        const passengerId = req.user.userType === 'passenger' ? req.user.id : req.body.passenger_id;
        const companyId = req.user.companyId || req.body.company_id;

        const query = `INSERT INTO bookings (passenger_id, company_id, pickup_address, drop_address, booking_date, pickup_time, ride_type, special_instructions, status, created_at) 
                      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', NOW())`;
        
        const [result] = await pool.execute(query, [passengerId, companyId, pickup_address, drop_address, booking_date, pickup_time, ride_type, special_instructions]);

        res.status(201).json({ 
            id: result.insertId, 
            message: 'Booking created successfully' 
        });

    } catch (error) {
        console.error('Booking creation error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.put('/api/bookings/:id', authenticateToken, async (req, res) => {
    try {
        const bookingId = req.params.id;
        const { status, driver_id, vehicle_id } = req.body;

        const query = `UPDATE bookings SET status = ?, driver_id = ?, vehicle_id = ?, updated_at = NOW() WHERE booking_id = ?`;
        
        await pool.execute(query, [status, driver_id, vehicle_id, bookingId]);

        res.json({ message: 'Booking updated successfully' });

    } catch (error) {
        console.error('Booking update error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Analytics endpoints
app.get('/api/analytics/dashboard', authenticateToken, async (req, res) => {
    try {
        const companyId = req.user.userType === 'admin' ? null : req.user.companyId;
        
        // Get basic stats
        const stats = {};
        
        // Total vehicles
        let vehicleQuery = 'SELECT COUNT(*) as count FROM vehicles';
        if (companyId) {
            vehicleQuery += ' WHERE company_id = ?';
        }
        const [vehicleRows] = await pool.execute(vehicleQuery, companyId ? [companyId] : []);
        stats.totalVehicles = vehicleRows[0].count;
        
        // Total drivers
        let driverQuery = 'SELECT COUNT(*) as count FROM drivers';
        if (companyId) {
            driverQuery += ' WHERE company_id = ?';
        }
        const [driverRows] = await pool.execute(driverQuery, companyId ? [companyId] : []);
        stats.totalDrivers = driverRows[0].count;
        
        // Total passengers
        let passengerQuery = 'SELECT COUNT(*) as count FROM passengers';
        if (companyId) {
            passengerQuery += ' WHERE company_id = ?';
        }
        const [passengerRows] = await pool.execute(passengerQuery, companyId ? [companyId] : []);
        stats.totalPassengers = passengerRows[0].count;
        
        // Today's bookings
        let bookingQuery = 'SELECT COUNT(*) as count FROM bookings WHERE DATE(booking_date) = CURDATE()';
        if (companyId) {
            bookingQuery += ' AND company_id = ?';
        }
        const [bookingRows] = await pool.execute(bookingQuery, companyId ? [companyId] : []);
        stats.todaysBookings = bookingRows[0].count;

        res.json(stats);

    } catch (error) {
        console.error('Analytics error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// File upload endpoint
app.post('/api/upload', authenticateToken, upload.single('file'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        res.json({
            filename: req.file.filename,
            originalName: req.file.originalname,
            size: req.file.size,
            path: req.file.path,
            url: `/uploads/${req.file.filename}`
        });

    } catch (error) {
        console.error('File upload error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Global error:', error);
    res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Start server
async function startServer() {
    try {
        await initDatabase();
        app.listen(PORT, () => {
            console.log(`🚀 FleetCabs Server running on port ${PORT}`);
            console.log(`📍 http://localhost:${PORT}`);
            console.log(`🌐 API Base URL: http://localhost:${PORT}/api`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

startServer();

module.exports = app;