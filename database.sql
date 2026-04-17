-- FleetCabs Complete Database Schema
-- Created: October 2025
-- Version: 2.0.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";

-- Database: fleetcabs
CREATE DATABASE IF NOT EXISTS `fleetcabs` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `fleetcabs`;

-- --------------------------------------------------------

-- Table structure for table `companies`
CREATE TABLE `companies` (
  `company_id` varchar(20) NOT NULL,
  `company_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `contact_person` varchar(255) DEFAULT NULL,
  `subscription_plan` enum('basic','premium','enterprise') DEFAULT 'basic',
  `status` enum('active','inactive','suspended') DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `last_login` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `drivers`
CREATE TABLE `drivers` (
  `driver_id` int(11) NOT NULL AUTO_INCREMENT,
  `driver_code` varchar(20) NOT NULL,
  `driver_name` varchar(255) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `license_number` varchar(50) NOT NULL,
  `license_expiry` date DEFAULT NULL,
  `company_id` varchar(20) NOT NULL,
  `status` enum('available','busy','offline','on_leave') DEFAULT 'available',
  `rating` decimal(3,2) DEFAULT 4.50,
  `total_trips` int(11) DEFAULT 0,
  `profile_image` varchar(255) DEFAULT NULL,
  `vehicle_assigned` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `last_login` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`driver_id`),
  UNIQUE KEY `driver_code` (`driver_code`),
  KEY `company_id` (`company_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `passengers`
CREATE TABLE `passengers` (
  `passenger_id` int(11) NOT NULL AUTO_INCREMENT,
  `employee_id` varchar(50) NOT NULL,
  `passenger_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `company_id` varchar(20) NOT NULL,
  `department` varchar(100) DEFAULT NULL,
  `pickup_address` text DEFAULT NULL,
  `drop_address` text DEFAULT NULL,
  `emergency_contact` varchar(20) DEFAULT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `rewards_points` int(11) DEFAULT 0,
  `carbon_saved` decimal(10,2) DEFAULT 0.00,
  `total_trips` int(11) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `last_login` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`passenger_id`),
  UNIQUE KEY `employee_id` (`employee_id`),
  KEY `company_id` (`company_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `vehicles`
CREATE TABLE `vehicles` (
  `vehicle_id` int(11) NOT NULL AUTO_INCREMENT,
  `vehicle_number` varchar(20) NOT NULL,
  `vehicle_type` enum('sedan','suv','hatchback','bus','van') NOT NULL,
  `brand` varchar(100) DEFAULT NULL,
  `model` varchar(100) DEFAULT NULL,
  `year` year(4) DEFAULT NULL,
  `capacity` int(11) NOT NULL,
  `fuel_type` enum('petrol','diesel','cng','electric','hybrid') DEFAULT 'petrol',
  `company_id` varchar(20) NOT NULL,
  `assigned_driver` int(11) DEFAULT NULL,
  `status` enum('available','in_use','maintenance','out_of_service') DEFAULT 'available',
  `mileage` decimal(5,2) DEFAULT NULL,
  `last_service_date` date DEFAULT NULL,
  `next_service_date` date DEFAULT NULL,
  `insurance_expiry` date DEFAULT NULL,
  `pollution_cert_expiry` date DEFAULT NULL,
  `gps_device_id` varchar(50) DEFAULT NULL,
  `camera_enabled` tinyint(1) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`vehicle_id`),
  UNIQUE KEY `vehicle_number` (`vehicle_number`),
  KEY `company_id` (`company_id`),
  KEY `assigned_driver` (`assigned_driver`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `bookings`
CREATE TABLE `bookings` (
  `booking_id` int(11) NOT NULL AUTO_INCREMENT,
  `passenger_id` int(11) NOT NULL,
  `company_id` varchar(20) NOT NULL,
  `driver_id` int(11) DEFAULT NULL,
  `vehicle_id` int(11) DEFAULT NULL,
  `pickup_address` text NOT NULL,
  `drop_address` text NOT NULL,
  `pickup_latitude` decimal(10,8) DEFAULT NULL,
  `pickup_longitude` decimal(11,8) DEFAULT NULL,
  `drop_latitude` decimal(10,8) DEFAULT NULL,
  `drop_longitude` decimal(11,8) DEFAULT NULL,
  `booking_date` date NOT NULL,
  `pickup_time` time NOT NULL,
  `actual_pickup_time` timestamp NULL DEFAULT NULL,
  `drop_time` timestamp NULL DEFAULT NULL,
  `ride_type` enum('pickup','drop','round_trip','adhoc') NOT NULL,
  `status` enum('pending','confirmed','assigned','in_progress','completed','cancelled') DEFAULT 'pending',
  `fare` decimal(10,2) DEFAULT NULL,
  `distance` decimal(8,2) DEFAULT NULL,
  `duration` int(11) DEFAULT NULL,
  `rating` int(11) DEFAULT NULL,
  `feedback` text DEFAULT NULL,
  `special_instructions` text DEFAULT NULL,
  `cancellation_reason` text DEFAULT NULL,
  `payment_status` enum('pending','paid','failed','refunded') DEFAULT 'pending',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`booking_id`),
  KEY `passenger_id` (`passenger_id`),
  KEY `company_id` (`company_id`),
  KEY `driver_id` (`driver_id`),
  KEY `vehicle_id` (`vehicle_id`),
  KEY `booking_date` (`booking_date`),
  KEY `status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `routes`
CREATE TABLE `routes` (
  `route_id` int(11) NOT NULL AUTO_INCREMENT,
  `route_name` varchar(255) NOT NULL,
  `company_id` varchar(20) NOT NULL,
  `route_type` enum('pickup','drop','shuttle') NOT NULL,
  `start_location` varchar(255) NOT NULL,
  `end_location` varchar(255) NOT NULL,
  `waypoints` json DEFAULT NULL,
  `estimated_time` int(11) DEFAULT NULL,
  `estimated_distance` decimal(8,2) DEFAULT NULL,
  `assigned_vehicle` int(11) DEFAULT NULL,
  `assigned_driver` int(11) DEFAULT NULL,
  `operating_days` set('monday','tuesday','wednesday','thursday','friday','saturday','sunday') DEFAULT NULL,
  `start_time` time DEFAULT NULL,
  `end_time` time DEFAULT NULL,
  `max_passengers` int(11) DEFAULT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`route_id`),
  KEY `company_id` (`company_id`),
  KEY `assigned_vehicle` (`assigned_vehicle`),
  KEY `assigned_driver` (`assigned_driver`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `route_stops`
CREATE TABLE `route_stops` (
  `stop_id` int(11) NOT NULL AUTO_INCREMENT,
  `route_id` int(11) NOT NULL,
  `stop_name` varchar(255) NOT NULL,
  `stop_address` text DEFAULT NULL,
  `latitude` decimal(10,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  `stop_order` int(11) NOT NULL,
  `estimated_arrival_time` time DEFAULT NULL,
  `stop_type` enum('pickup','drop','waypoint') DEFAULT 'pickup',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`stop_id`),
  KEY `route_id` (`route_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `vehicle_tracking`
CREATE TABLE `vehicle_tracking` (
  `tracking_id` int(11) NOT NULL AUTO_INCREMENT,
  `vehicle_id` int(11) NOT NULL,
  `driver_id` int(11) NOT NULL,
  `latitude` decimal(10,8) NOT NULL,
  `longitude` decimal(11,8) NOT NULL,
  `speed` decimal(5,2) DEFAULT NULL,
  `heading` int(11) DEFAULT NULL,
  `fuel_level` decimal(5,2) DEFAULT NULL,
  `engine_status` enum('on','off') DEFAULT 'off',
  `odometer` decimal(10,2) DEFAULT NULL,
  `timestamp` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`tracking_id`),
  KEY `vehicle_id` (`vehicle_id`),
  KEY `driver_id` (`driver_id`),
  KEY `timestamp` (`timestamp`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `notifications`
CREATE TABLE `notifications` (
  `notification_id` int(11) NOT NULL AUTO_INCREMENT,
  `recipient_type` enum('passenger','driver','manager','admin','all') NOT NULL,
  `recipient_id` varchar(50) DEFAULT NULL,
  `company_id` varchar(20) DEFAULT NULL,
  `title` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `notification_type` enum('booking','alert','maintenance','system','emergency') NOT NULL,
  `priority` enum('low','medium','high','urgent') DEFAULT 'medium',
  `is_read` tinyint(1) DEFAULT 0,
  `action_url` varchar(255) DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`notification_id`),
  KEY `recipient_type` (`recipient_type`),
  KEY `recipient_id` (`recipient_id`),
  KEY `company_id` (`company_id`),
  KEY `is_read` (`is_read`),
  KEY `created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `system_admins`
CREATE TABLE `system_admins` (
  `admin_id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(100) NOT NULL,
  `admin_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `security_code` varchar(20) NOT NULL,
  `role` enum('super_admin','admin','support') DEFAULT 'admin',
  `permissions` json DEFAULT NULL,
  `last_login` timestamp NULL DEFAULT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`admin_id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `rewards`
CREATE TABLE `rewards` (
  `reward_id` int(11) NOT NULL AUTO_INCREMENT,
  `passenger_id` int(11) NOT NULL,
  `company_id` varchar(20) NOT NULL,
  `points_earned` int(11) NOT NULL,
  `points_type` enum('eco_trip','punctuality','feedback','referral','milestone') NOT NULL,
  `trip_id` int(11) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `carbon_saved` decimal(8,2) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`reward_id`),
  KEY `passenger_id` (`passenger_id`),
  KEY `company_id` (`company_id`),
  KEY `trip_id` (`trip_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `reward_redemptions`
CREATE TABLE `reward_redemptions` (
  `redemption_id` int(11) NOT NULL AUTO_INCREMENT,
  `passenger_id` int(11) NOT NULL,
  `company_id` varchar(20) NOT NULL,
  `reward_type` enum('free_coffee','gift_voucher','free_ride','plant_tree','custom') NOT NULL,
  `points_used` int(11) NOT NULL,
  `reward_value` varchar(255) DEFAULT NULL,
  `status` enum('pending','approved','delivered','cancelled') DEFAULT 'pending',
  `redeemed_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `delivered_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`redemption_id`),
  KEY `passenger_id` (`passenger_id`),
  KEY `company_id` (`company_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `emergency_contacts`
CREATE TABLE `emergency_contacts` (
  `contact_id` int(11) NOT NULL AUTO_INCREMENT,
  `passenger_id` int(11) NOT NULL,
  `contact_name` varchar(255) NOT NULL,
  `contact_phone` varchar(20) NOT NULL,
  `relationship` varchar(100) DEFAULT NULL,
  `is_primary` tinyint(1) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`contact_id`),
  KEY `passenger_id` (`passenger_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `maintenance_records`
CREATE TABLE `maintenance_records` (
  `maintenance_id` int(11) NOT NULL AUTO_INCREMENT,
  `vehicle_id` int(11) NOT NULL,
  `maintenance_type` enum('scheduled','breakdown','accident','inspection') NOT NULL,
  `description` text NOT NULL,
  `cost` decimal(10,2) DEFAULT NULL,
  `service_provider` varchar(255) DEFAULT NULL,
  `start_date` date NOT NULL,
  `completion_date` date DEFAULT NULL,
  `next_service_date` date DEFAULT NULL,
  `status` enum('scheduled','in_progress','completed','cancelled') DEFAULT 'scheduled',
  `created_by` varchar(50) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`maintenance_id`),
  KEY `vehicle_id` (`vehicle_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Table structure for table `analytics_data`
CREATE TABLE `analytics_data` (
  `analytics_id` int(11) NOT NULL AUTO_INCREMENT,
  `company_id` varchar(20) NOT NULL,
  `metric_type` enum('fuel_consumption','distance_traveled','trips_completed','revenue','carbon_saved','efficiency') NOT NULL,
  `metric_value` decimal(15,4) NOT NULL,
  `vehicle_id` int(11) DEFAULT NULL,
  `driver_id` int(11) DEFAULT NULL,
  `date_recorded` date NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`analytics_id`),
  KEY `company_id` (`company_id`),
  KEY `metric_type` (`metric_type`),
  KEY `date_recorded` (`date_recorded`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

-- Sample Data Insertion

-- Insert sample companies
INSERT INTO `companies` (`company_id`, `company_name`, `email`, `password`, `phone`, `address`, `contact_person`, `subscription_plan`, `status`) VALUES
('TECH001', 'TechSolutions Pvt Ltd', 'manager@techsolutions.com', '$2a$10$K8k1iEPLkJg8q0YGY2e4qe6LjZo4q.Zf6jQzRxY8Jt5tOoAl8xLfy', '+91-9876543210', 'Electronic City, Bangalore, Karnataka 560100', 'Rajesh Kumar', 'premium', 'active'),
('CALL001', 'CallCenter Pro', 'admin@callcenterpro.com', '$2a$10$K8k1iEPLkJg8q0YGY2e4qe6LjZo4q.Zf6jQzRxY8Jt5tOoAl8xLfy', '+91-9876543211', 'Gurgaon, Haryana 122001', 'Priya Sharma', 'enterprise', 'active'),
('INFO001', 'InfoTech Ltd', 'contact@infotech.com', '$2a$10$K8k1iEPLkJg8q0YGY2e4qe6LjZo4q.Zf6jQzRxY8Jt5tOoAl8xLfy', '+91-9876543212', 'Noida, Uttar Pradesh 201301', 'Amit Patel', 'basic', 'active');

-- Insert system admin
INSERT INTO `system_admins` (`username`, `admin_name`, `email`, `password`, `security_code`, `role`, `status`) VALUES
('superadmin', 'System Administrator', 'admin@fleetcabs.com', '$2a$10$K8k1iEPLkJg8q0YGY2e4qe6LjZo4q.Zf6jQzRxY8Jt5tOoAl8xLfy', 'FLEET2024', 'super_admin', 'active');

-- Insert sample drivers
INSERT INTO `drivers` (`driver_code`, `driver_name`, `email`, `password`, `phone`, `license_number`, `company_id`, `status`, `rating`) VALUES
('DR001', 'Ramesh Kumar', 'ramesh@techsolutions.com', '$2a$10$K8k1iEPLkJg8q0YGY2e4qe6LjZo4q.Zf6jQzRxY8Jt5tOoAl8xLfy', '+91-9876543220', 'DL123456789', 'TECH001', 'available', 4.8),
('DR002', 'Suresh Singh', 'suresh@callcenterpro.com', '$2a$10$K8k1iEPLkJg8q0YGY2e4qe6LjZo4q.Zf6jQzRxY8Jt5tOoAl8xLfy', '+91-9876543221', 'DL123456790', 'CALL001', 'available', 4.6),
('DR003', 'Mahesh Yadav', 'mahesh@infotech.com', '$2a$10$K8k1iEPLkJg8q0YGY2e4qe6LjZo4q.Zf6jQzRxY8Jt5tOoAl8xLfy', '+91-9876543222', 'DL123456791', 'INFO001', 'available', 4.7);

-- Insert sample passengers
INSERT INTO `passengers` (`employee_id`, `passenger_name`, `email`, `password`, `phone`, `company_id`, `department`, `pickup_address`, `drop_address`, `rewards_points`, `carbon_saved`) VALUES
('EMP001', 'John Sharma', 'john@techsolutions.com', '$2a$10$K8k1iEPLkJg8q0YGY2e4qe6LjZo4q.Zf6jQzRxY8Jt5tOoAl8xLfy', '+91-9876543230', 'TECH001', 'Software Development', 'BTM Layout, Bangalore', 'Electronic City, Bangalore', 245, 45.50),
('EMP002', 'Priya Singh', 'priya@callcenterpro.com', '$2a$10$K8k1iEPLkJg8q0YGY2e4qe6LjZo4q.Zf6jQzRxY8Jt5tOoAl8xLfy', '+91-9876543231', 'CALL001', 'Customer Support', 'DLF Phase 1, Gurgaon', 'Cyber City, Gurgaon', 198, 38.20),
('EMP003', 'Amit Kumar', 'amit@infotech.com', '$2a$10$K8k1iEPLkJg8q0YGY2e4qe6LjZo4q.Zf6jQzRxY8Jt5tOoAl8xLfy', '+91-9876543232', 'INFO001', 'Quality Assurance', 'Sector 62, Noida', 'Sector 18, Noida', 167, 32.10);

-- Insert sample vehicles
INSERT INTO `vehicles` (`vehicle_number`, `vehicle_type`, `brand`, `model`, `capacity`, `fuel_type`, `company_id`, `assigned_driver`, `status`, `camera_enabled`) VALUES
('DL-01-AB-1234', 'sedan', 'Toyota', 'Camry', 4, 'petrol', 'TECH001', 1, 'available', 1),
('DL-01-CD-5678', 'suv', 'Mahindra', 'Scorpio', 7, 'diesel', 'CALL001', 2, 'available', 1),
('DL-01-EF-9012', 'bus', 'Tata', 'Starbus', 35, 'electric', 'INFO001', 3, 'available', 1);

-- Insert sample routes
INSERT INTO `routes` (`route_name`, `company_id`, `route_type`, `start_location`, `end_location`, `estimated_time`, `estimated_distance`, `operating_days`, `start_time`, `max_passengers`) VALUES
('Route 1 - Electronic City', 'TECH001', 'pickup', 'BTM Layout Metro', 'Electronic City Phase 1', 45, 18.5, 'monday,tuesday,wednesday,thursday,friday', '08:00:00', 25),
('Route 2 - Cyber City', 'CALL001', 'pickup', 'DLF Phase 1', 'Cyber City Hub', 35, 12.8, 'monday,tuesday,wednesday,thursday,friday,saturday', '09:00:00', 30),
('Route 3 - Noida Tech Park', 'INFO001', 'shuttle', 'Sector 62 Metro', 'Sector 18 IT Park', 25, 8.2, 'monday,tuesday,wednesday,thursday,friday', '08:30:00', 40);

-- Insert sample bookings
INSERT INTO `bookings` (`passenger_id`, `company_id`, `driver_id`, `vehicle_id`, `pickup_address`, `drop_address`, `booking_date`, `pickup_time`, `ride_type`, `status`, `fare`) VALUES
(1, 'TECH001', 1, 1, 'BTM Layout Metro Station', 'Electronic City Phase 1', CURDATE(), '08:15:00', 'pickup', 'confirmed', 150.00),
(2, 'CALL001', 2, 2, 'DLF Phase 1 Metro', 'Cyber City', CURDATE(), '09:00:00', 'pickup', 'in_progress', 120.00),
(3, 'INFO001', 3, 3, 'Sector 62 Metro', 'Sector 18 IT Park', CURDATE(), '08:30:00', 'shuttle', 'completed', 80.00);

-- --------------------------------------------------------

-- Foreign Key Constraints

ALTER TABLE `drivers`
  ADD CONSTRAINT `drivers_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`company_id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `passengers`
  ADD CONSTRAINT `passengers_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`company_id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `vehicles`
  ADD CONSTRAINT `vehicles_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`company_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `vehicles_ibfk_2` FOREIGN KEY (`assigned_driver`) REFERENCES `drivers` (`driver_id`) ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE `bookings`
  ADD CONSTRAINT `bookings_ibfk_1` FOREIGN KEY (`passenger_id`) REFERENCES `passengers` (`passenger_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `bookings_ibfk_2` FOREIGN KEY (`company_id`) REFERENCES `companies` (`company_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `bookings_ibfk_3` FOREIGN KEY (`driver_id`) REFERENCES `drivers` (`driver_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `bookings_ibfk_4` FOREIGN KEY (`vehicle_id`) REFERENCES `vehicles` (`vehicle_id`) ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE `routes`
  ADD CONSTRAINT `routes_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`company_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `routes_ibfk_2` FOREIGN KEY (`assigned_vehicle`) REFERENCES `vehicles` (`vehicle_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `routes_ibfk_3` FOREIGN KEY (`assigned_driver`) REFERENCES `drivers` (`driver_id`) ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE `route_stops`
  ADD CONSTRAINT `route_stops_ibfk_1` FOREIGN KEY (`route_id`) REFERENCES `routes` (`route_id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `vehicle_tracking`
  ADD CONSTRAINT `vehicle_tracking_ibfk_1` FOREIGN KEY (`vehicle_id`) REFERENCES `vehicles` (`vehicle_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `vehicle_tracking_ibfk_2` FOREIGN KEY (`driver_id`) REFERENCES `drivers` (`driver_id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `rewards`
  ADD CONSTRAINT `rewards_ibfk_1` FOREIGN KEY (`passenger_id`) REFERENCES `passengers` (`passenger_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `rewards_ibfk_2` FOREIGN KEY (`company_id`) REFERENCES `companies` (`company_id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `reward_redemptions`
  ADD CONSTRAINT `reward_redemptions_ibfk_1` FOREIGN KEY (`passenger_id`) REFERENCES `passengers` (`passenger_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `reward_redemptions_ibfk_2` FOREIGN KEY (`company_id`) REFERENCES `companies` (`company_id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `emergency_contacts`
  ADD CONSTRAINT `emergency_contacts_ibfk_1` FOREIGN KEY (`passenger_id`) REFERENCES `passengers` (`passenger_id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `maintenance_records`
  ADD CONSTRAINT `maintenance_records_ibfk_1` FOREIGN KEY (`vehicle_id`) REFERENCES `vehicles` (`vehicle_id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- --------------------------------------------------------

-- Indexes for better performance
CREATE INDEX `idx_bookings_status_date` ON `bookings` (`status`, `booking_date`);
CREATE INDEX `idx_vehicles_status_company` ON `vehicles` (`status`, `company_id`);
CREATE INDEX `idx_drivers_status_company` ON `drivers` (`status`, `company_id`);
CREATE INDEX `idx_passengers_company_active` ON `passengers` (`company_id`, `status`);
CREATE INDEX `idx_tracking_vehicle_time` ON `vehicle_tracking` (`vehicle_id`, `timestamp`);
CREATE INDEX `idx_notifications_recipient` ON `notifications` (`recipient_type`, `recipient_id`, `is_read`);

-- --------------------------------------------------------

-- Views for common queries

-- Active bookings view
CREATE VIEW `active_bookings` AS
SELECT 
    b.booking_id,
    b.booking_date,
    b.pickup_time,
    b.status,
    p.passenger_name,
    p.employee_id,
    d.driver_name,
    v.vehicle_number,
    c.company_name,
    b.pickup_address,
    b.drop_address
FROM bookings b
LEFT JOIN passengers p ON b.passenger_id = p.passenger_id
LEFT JOIN drivers d ON b.driver_id = d.driver_id
LEFT JOIN vehicles v ON b.vehicle_id = v.vehicle_id
LEFT JOIN companies c ON b.company_id = c.company_id
WHERE b.status IN ('confirmed', 'assigned', 'in_progress');

-- Vehicle utilization view
CREATE VIEW `vehicle_utilization` AS
SELECT 
    v.vehicle_id,
    v.vehicle_number,
    v.vehicle_type,
    c.company_name,
    d.driver_name,
    v.status,
    COUNT(b.booking_id) as total_bookings,
    COUNT(CASE WHEN b.status = 'completed' THEN 1 END) as completed_bookings
FROM vehicles v
LEFT JOIN companies c ON v.company_id = c.company_id
LEFT JOIN drivers d ON v.assigned_driver = d.driver_id
LEFT JOIN bookings b ON v.vehicle_id = b.vehicle_id
GROUP BY v.vehicle_id;

-- Driver performance view
CREATE VIEW `driver_performance` AS
SELECT 
    d.driver_id,
    d.driver_name,
    d.driver_code,
    c.company_name,
    d.rating,
    d.total_trips,
    COUNT(b.booking_id) as monthly_trips,
    AVG(b.rating) as monthly_rating
FROM drivers d
LEFT JOIN companies c ON d.company_id = c.company_id
LEFT JOIN bookings b ON d.driver_id = b.driver_id AND MONTH(b.booking_date) = MONTH(CURDATE())
GROUP BY d.driver_id;

COMMIT;