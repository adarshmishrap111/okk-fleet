-- FleetCabs Database Schema
-- Complete SQL schema for production deployment

-- Users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) NOT NULL,
    role ENUM('admin', 'driver', 'customer', 'company_admin') DEFAULT 'customer',
    company_id INT,
    password_hash VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Companies table
CREATE TABLE companies (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    address TEXT NOT NULL,
    contract_start_date DATE,
    contract_end_date DATE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Vehicles table
CREATE TABLE vehicles (
    id SERIAL PRIMARY KEY,
    vehicle_number VARCHAR(20) UNIQUE NOT NULL,
    vehicle_type ENUM('sedan', 'suv', 'bus', 'mini_bus') NOT NULL,
    capacity INT NOT NULL,
    driver_id INT,
    is_active BOOLEAN DEFAULT true,
    maintenance_status ENUM('active', 'maintenance', 'retired') DEFAULT 'active',
    last_maintenance_date DATE,
    next_maintenance_date DATE,
    insurance_expiry DATE,
    registration_expiry DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (driver_id) REFERENCES users(id)
);

-- Bookings table
CREATE TABLE bookings (
    id SERIAL PRIMARY KEY,
    booking_reference VARCHAR(20) UNIQUE NOT NULL,
    customer_id INT NOT NULL,
    company_id INT NOT NULL,
    vehicle_id INT,
    driver_id INT,
    pickup_location VARCHAR(500) NOT NULL,
    pickup_latitude DECIMAL(10, 8),
    pickup_longitude DECIMAL(11, 8),
    drop_location VARCHAR(500) NOT NULL,
    drop_latitude DECIMAL(10, 8),
    drop_longitude DECIMAL(11, 8),
    scheduled_pickup_time TIMESTAMP NOT NULL,
    actual_pickup_time TIMESTAMP,
    actual_drop_time TIMESTAMP,
    passenger_count INT DEFAULT 1,
    service_type ENUM('fixed_route', 'door_to_door', 'corporate_rental') NOT NULL,
    status ENUM('pending', 'confirmed', 'assigned', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending',
    fare DECIMAL(10, 2),
    special_requirements TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES users(id),
    FOREIGN KEY (company_id) REFERENCES companies(id),
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id),
    FOREIGN KEY (driver_id) REFERENCES users(id)
);

-- Vehicle tracking table
CREATE TABLE vehicle_tracking (
    id SERIAL PRIMARY KEY,
    vehicle_id INT NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    speed DECIMAL(5, 2) DEFAULT 0,
    heading DECIMAL(5, 2),
    altitude DECIMAL(8, 2),
    accuracy DECIMAL(8, 2),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id),
    INDEX idx_vehicle_timestamp (vehicle_id, timestamp)
);

-- Camera monitoring table
CREATE TABLE vehicle_cameras (
    id SERIAL PRIMARY KEY,
    vehicle_id INT NOT NULL,
    camera_position ENUM('front', 'rear', 'interior', 'left', 'right') NOT NULL,
    camera_url VARCHAR(500),
    is_online BOOLEAN DEFAULT false,
    is_recording BOOLEAN DEFAULT false,
    last_ping TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id)
);

-- Emergency alerts table
CREATE TABLE emergency_alerts (
    id SERIAL PRIMARY KEY,
    vehicle_id INT NOT NULL,
    booking_id INT,
    alert_type ENUM('panic_button', 'accident', 'breakdown', 'medical', 'security') NOT NULL,
    severity ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium',
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    description TEXT,
    status ENUM('active', 'acknowledged', 'resolved') DEFAULT 'active',
    acknowledged_by INT,
    acknowledged_at TIMESTAMP,
    resolved_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id),
    FOREIGN KEY (booking_id) REFERENCES bookings(id),
    FOREIGN KEY (acknowledged_by) REFERENCES users(id)
);

-- Routes table
CREATE TABLE routes (
    id SERIAL PRIMARY KEY,
    route_name VARCHAR(100) NOT NULL,
    company_id INT NOT NULL,
    waypoints JSON NOT NULL,
    estimated_duration INT, -- in minutes
    estimated_distance DECIMAL(8, 2), -- in kilometers
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id)
);

-- Weather data table
CREATE TABLE weather_data (
    id SERIAL PRIMARY KEY,
    location VARCHAR(100) NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    temperature DECIMAL(5, 2),
    humidity INT,
    wind_speed DECIMAL(5, 2),
    weather_condition VARCHAR(50),
    description VARCHAR(200),
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_location_time (location, recorded_at)
);

-- Analytics table
CREATE TABLE analytics_data (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL,
    company_id INT,
    total_bookings INT DEFAULT 0,
    completed_trips INT DEFAULT 0,
    cancelled_trips INT DEFAULT 0,
    total_revenue DECIMAL(12, 2) DEFAULT 0,
    total_distance DECIMAL(10, 2) DEFAULT 0,
    fuel_consumption DECIMAL(8, 2) DEFAULT 0,
    carbon_footprint DECIMAL(8, 2) DEFAULT 0,
    customer_rating DECIMAL(3, 2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id),
    UNIQUE KEY unique_date_company (date, company_id)
);

-- Notifications table
CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    type ENUM('booking', 'alert', 'maintenance', 'general') DEFAULT 'general',
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- System settings table
CREATE TABLE system_settings (
    id SERIAL PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    description VARCHAR(500),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default system settings
INSERT INTO system_settings (setting_key, setting_value, description) VALUES
('company_name', 'FleetCabs', 'Company name displayed on website'),
('support_email', 'support@fleetcabs.com', 'Primary support email'),
('support_phone', '+91-9876543210', 'Primary support phone number'),
('emergency_number', '108', 'Emergency contact number'),
('max_booking_advance_days', '30', 'Maximum days in advance for booking'),
('cancellation_window_hours', '2', 'Hours before pickup for cancellation'),
('tracking_update_interval', '30', 'GPS tracking update interval in seconds'),
('camera_recording_retention_days', '30', 'Days to retain camera recordings');

-- Create indexes for performance
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_date ON bookings(scheduled_pickup_time);
CREATE INDEX idx_vehicles_status ON vehicles(maintenance_status);
CREATE INDEX idx_tracking_timestamp ON vehicle_tracking(timestamp);
CREATE INDEX idx_alerts_status ON emergency_alerts(status);

-- Views for common queries
CREATE VIEW active_bookings AS
SELECT 
    b.*,
    u.name as customer_name,
    u.phone as customer_phone,
    c.name as company_name,
    v.vehicle_number,
    d.name as driver_name
FROM bookings b
LEFT JOIN users u ON b.customer_id = u.id
LEFT JOIN companies c ON b.company_id = c.id
LEFT JOIN vehicles v ON b.vehicle_id = v.id
LEFT JOIN users d ON b.driver_id = d.id
WHERE b.status IN ('confirmed', 'assigned', 'in_progress');

CREATE VIEW fleet_status AS
SELECT 
    COUNT(*) as total_vehicles,
    SUM(CASE WHEN maintenance_status = 'active' THEN 1 ELSE 0 END) as active_vehicles,
    SUM(CASE WHEN maintenance_status = 'maintenance' THEN 1 ELSE 0 END) as maintenance_vehicles,
    SUM(CASE WHEN maintenance_status = 'retired' THEN 1 ELSE 0 END) as retired_vehicles
FROM vehicles;