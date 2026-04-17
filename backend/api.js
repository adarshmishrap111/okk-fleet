// FleetCabs Backend API Functions
// This file contains all backend functionality for deployment

class FleetCabsAPI {
    constructor() {
        this.baseURL = 'https://api.fleetcabs.com'; // Replace with your actual API URL
        this.apiKey = process.env.FLEETCABS_API_KEY || 'your-api-key-here';
    }

    // Booking Management
    async createBooking(bookingData) {
        try {
            const response = await fetch(`${this.baseURL}/api/bookings`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify({
                    customerName: bookingData.name,
                    email: bookingData.email,
                    phone: bookingData.phone,
                    pickupLocation: bookingData.pickup,
                    dropLocation: bookingData.drop,
                    dateTime: bookingData.datetime,
                    serviceType: bookingData.service,
                    passengers: bookingData.passengers,
                    specialRequirements: bookingData.requirements,
                    createdAt: new Date().toISOString()
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            return {
                success: true,
                bookingId: result.bookingId,
                message: 'Booking created successfully',
                data: result
            };
        } catch (error) {
            console.error('Booking creation failed:', error);
            return {
                success: false,
                message: 'Failed to create booking. Please try again.',
                error: error.message
            };
        }
    }

    // Live Tracking Functions
    async getVehicleLocation(vehicleId) {
        try {
            const response = await fetch(`${this.baseURL}/api/tracking/${vehicleId}`, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            });

            const data = await response.json();
            return {
                success: true,
                vehicleId: vehicleId,
                latitude: data.latitude,
                longitude: data.longitude,
                speed: data.speed,
                heading: data.heading,
                lastUpdated: data.timestamp,
                driverName: data.driverName,
                vehicleNumber: data.vehicleNumber,
                status: data.status
            };
        } catch (error) {
            console.error('Location fetch failed:', error);
            return {
                success: false,
                message: 'Unable to fetch vehicle location',
                error: error.message
            };
        }
    }

    // Camera Monitoring
    async getCameraFeed(vehicleId, cameraId) {
        try {
            const response = await fetch(`${this.baseURL}/api/camera/${vehicleId}/${cameraId}`, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            });

            const data = await response.json();
            return {
                success: true,
                streamUrl: data.streamUrl,
                isOnline: data.isOnline,
                quality: data.quality,
                recordingStatus: data.recordingStatus
            };
        } catch (error) {
            console.error('Camera feed failed:', error);
            return {
                success: false,
                message: 'Camera feed unavailable',
                error: error.message
            };
        }
    }

    // Weather Integration
    async getWeatherData(location) {
        try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${process.env.WEATHER_API_KEY}&units=metric`);
            const data = await response.json();
            
            return {
                success: true,
                temperature: Math.round(data.main.temp),
                condition: data.weather[0].main,
                description: data.weather[0].description,
                humidity: data.main.humidity,
                windSpeed: data.wind.speed,
                icon: data.weather[0].icon
            };
        } catch (error) {
            console.error('Weather fetch failed:', error);
            return {
                success: false,
                temperature: 25,
                condition: 'Clear',
                description: 'Weather data unavailable'
            };
        }
    }

    // Route Optimization
    async optimizeRoute(waypoints) {
        try {
            const response = await fetch(`${this.baseURL}/api/route/optimize`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify({
                    waypoints: waypoints,
                    optimize: true,
                    avoidTolls: false,
                    avoidHighways: false
                })
            });

            const data = await response.json();
            return {
                success: true,
                optimizedRoute: data.routes[0],
                duration: data.routes[0].duration,
                distance: data.routes[0].distance,
                waypoints: data.routes[0].waypoints
            };
        } catch (error) {
            console.error('Route optimization failed:', error);
            return {
                success: false,
                message: 'Route optimization unavailable',
                error: error.message
            };
        }
    }

    // Emergency Alert System
    async sendEmergencyAlert(vehicleId, alertType, location) {
        try {
            const response = await fetch(`${this.baseURL}/api/emergency`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify({
                    vehicleId: vehicleId,
                    alertType: alertType,
                    location: location,
                    timestamp: new Date().toISOString(),
                    severity: 'high'
                })
            });

            const result = await response.json();
            return {
                success: true,
                alertId: result.alertId,
                message: 'Emergency alert sent successfully'
            };
        } catch (error) {
            console.error('Emergency alert failed:', error);
            return {
                success: false,
                message: 'Failed to send emergency alert',
                error: error.message
            };
        }
    }

    // Fleet Management
    async getFleetStatus() {
        try {
            const response = await fetch(`${this.baseURL}/api/fleet/status`, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            });

            const data = await response.json();
            return {
                success: true,
                totalVehicles: data.totalVehicles,
                activeVehicles: data.activeVehicles,
                maintenanceVehicles: data.maintenanceVehicles,
                availableVehicles: data.availableVehicles,
                ongoingTrips: data.ongoingTrips
            };
        } catch (error) {
            console.error('Fleet status failed:', error);
            return {
                success: false,
                message: 'Fleet status unavailable',
                error: error.message
            };
        }
    }

    // Analytics and Reporting
    async getAnalytics(dateRange) {
        try {
            const response = await fetch(`${this.baseURL}/api/analytics?from=${dateRange.from}&to=${dateRange.to}`, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            });

            const data = await response.json();
            return {
                success: true,
                totalBookings: data.totalBookings,
                completedTrips: data.completedTrips,
                revenue: data.revenue,
                customerSatisfaction: data.customerSatisfaction,
                fuelConsumption: data.fuelConsumption,
                carbonFootprint: data.carbonFootprint
            };
        } catch (error) {
            console.error('Analytics fetch failed:', error);
            return {
                success: false,
                message: 'Analytics data unavailable',
                error: error.message
            };
        }
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FleetCabsAPI;
} else {
    window.FleetCabsAPI = FleetCabsAPI;
}