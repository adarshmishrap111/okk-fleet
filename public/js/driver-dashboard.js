// Driver Dashboard JavaScript
class DriverDashboard {
    constructor() {
        this.driverData = this.loadDriverData();
        this.routeStatus = 'pending';
        this.currentLocation = { lat: 12.9716, lng: 77.5946 }; // Bangalore
        this.activeTab = 'pickup';
        this.routeProgress = 40;
        this.init();
    }

    init() {
        this.updateCurrentTime();
        this.loadDashboardData();
        this.loadPassengerData();
        this.loadTripHistory();
        this.updateVehicleStatus();
        this.setupNotifications();
        
        // Update time every minute
        setInterval(() => this.updateCurrentTime(), 60000);
        
        // Update location and status every 30 seconds
        setInterval(() => this.updateLiveData(), 30000);
        
        // Simulate vehicle data updates
        setInterval(() => this.updateVehicleStatus(), 10000);
    }

    loadDriverData() {
        // In real implementation, this would come from backend
        return {
            driverName: "Ramesh Kumar",
            companyName: "Tech Solutions Pvt Ltd",
            vehicleNumber: "KA01AB1234",
            routeName: "Route 1 - Electronics City",
            routeDescription: "Morning pickup from Electronics City to Office Campus",
            startTime: "8:00 AM",
            totalStops: 5,
            totalPassengers: 15,
            completedStops: 2,
            nextStop: {
                name: "BTM Layout - Metro Station",
                distance: "2.3 km",
                passengers: 3
            },
            currentLocation: "Electronics City Phase 1"
        };
    }

    updateCurrentTime() {
        const now = new Date();
        const options = {
            weekday: 'short',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        };
        
        const timeElement = document.getElementById('currentTime');
        if (timeElement) {
            timeElement.textContent = now.toLocaleDateString('en-US', options);
        }
    }

    loadDashboardData() {
        // Update driver and company info
        document.getElementById('driverName').textContent = this.driverData.driverName;
        document.getElementById('companyName').textContent = this.driverData.companyName;
        
        // Update route information
        document.getElementById('routeName').textContent = this.driverData.routeName;
        document.getElementById('routeDescription').textContent = this.driverData.routeDescription;
        document.getElementById('startTime').textContent = this.driverData.startTime;
        document.getElementById('totalStops').textContent = this.driverData.totalStops;
        document.getElementById('totalPassengers').textContent = this.driverData.totalPassengers;
        
        // Update current location
        document.getElementById('currentLocation').textContent = this.driverData.currentLocation;
        
        // Update next stop info
        document.getElementById('nextStopName').textContent = this.driverData.nextStop.name;
        document.getElementById('nextStopDistance').textContent = this.driverData.nextStop.distance;
        document.getElementById('nextStopPassengers').textContent = `${this.driverData.nextStop.passengers} passengers waiting`;
        
        // Update route progress
        document.getElementById('completedStops').textContent = this.driverData.completedStops;
        document.getElementById('totalRouteStops').textContent = this.driverData.totalStops;
        document.getElementById('routeProgressFill').style.width = `${this.routeProgress}%`;
    }

    loadPassengerData() {
        const pickupPassengers = [
            {
                name: "Priya Sharma",
                phone: "+91 9876543210",
                location: "BTM Layout Metro",
                time: "8:15 AM",
                empId: "EMP001"
            },
            {
                name: "Amit Kumar",
                phone: "+91 9876543211",
                location: "Silk Board Junction",
                time: "8:20 AM",
                empId: "EMP002"
            },
            {
                name: "Sneha Reddy",
                phone: "+91 9876543212",
                location: "Electronic City Phase 1",
                time: "8:05 AM",
                empId: "EMP003"
            }
        ];

        const onboardPassengers = [
            {
                name: "Vikram Singh",
                phone: "+91 9876543213",
                location: "On Board",
                destination: "Office Campus",
                empId: "EMP004"
            },
            {
                name: "Ravi Patel",
                phone: "+91 9876543214",
                location: "On Board",
                destination: "Office Campus",
                empId: "EMP005"
            }
        ];

        this.pickupPassengers = pickupPassengers;
        this.onboardPassengers = onboardPassengers;
        
        // Update passenger count in tabs
        document.querySelector('.tab-btn[onclick="showPassengerTab(\'pickup\')"]').innerHTML = `
            <i class="fas fa-arrow-up"></i>
            Pickup (${pickupPassengers.length})
        `;
        
        document.querySelector('.tab-btn[onclick="showPassengerTab(\'onboard\')"]').innerHTML = `
            <i class="fas fa-users"></i>
            On Board (${onboardPassengers.length})
        `;

        this.showPassengerTab('pickup');
    }

    showPassengerTab(tabType) {
        // Update active tab
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[onclick="showPassengerTab('${tabType}')"]`).classList.add('active');
        
        this.activeTab = tabType;
        
        const passengerList = document.getElementById('passengerList');
        const passengers = tabType === 'pickup' ? this.pickupPassengers : this.onboardPassengers;
        
        passengerList.innerHTML = passengers.map(passenger => `
            <div class="passenger-item">
                <div class="passenger-info">
                    <h4>${passenger.name}</h4>
                    <p><i class="fas fa-map-marker-alt"></i> ${passenger.location}</p>
                    <p><i class="fas fa-clock"></i> ${passenger.time || passenger.destination}</p>
                    <p><i class="fas fa-id-card"></i> ${passenger.empId}</p>
                </div>
                <div class="passenger-actions">
                    <button class="call-btn" onclick="callPassenger('${passenger.phone}')">
                        <i class="fas fa-phone"></i>
                    </button>
                    <button class="message-btn" onclick="messagePassenger('${passenger.phone}')">
                        <i class="fas fa-sms"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    loadTripHistory() {
        const tripHistory = [
            {
                date: "2024-01-14",
                route: "Route 1 - Electronics City",
                passengers: 14,
                status: "completed",
                duration: "45 mins"
            },
            {
                date: "2024-01-13",
                route: "Route 1 - Electronics City",
                passengers: 16,
                status: "completed",
                duration: "50 mins"
            },
            {
                date: "2024-01-12",
                route: "Route 1 - Electronics City",
                passengers: 13,
                status: "completed",
                duration: "42 mins"
            }
        ];

        const tripHistoryElement = document.getElementById('tripHistory');
        if (tripHistoryElement) {
            tripHistoryElement.innerHTML = tripHistory.map(trip => `
                <div class="trip-item">
                    <div class="trip-info">
                        <h4>${trip.route}</h4>
                        <p>${trip.date} • ${trip.passengers} passengers • ${trip.duration}</p>
                    </div>
                    <span class="trip-status status-badge ${trip.status}">${trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}</span>
                </div>
            `).join('');
        }
    }

    updateVehicleStatus() {
        // Simulate real-time vehicle data
        const speed = Math.floor(Math.random() * 20) + 30; // 30-50 km/h
        const fuel = Math.floor(Math.random() * 30) + 70; // 70-100%
        const distance = (12.5 + Math.random() * 2).toFixed(1); // Around 12.5 km
        
        document.getElementById('currentSpeed').textContent = `${speed} km/h`;
        document.getElementById('fuelLevel').textContent = `${fuel}%`;
        document.getElementById('totalDistance').textContent = `${distance} km`;
    }

    updateLiveData() {
        // Simulate location updates
        this.currentLocation.lat += (Math.random() - 0.5) * 0.001;
        this.currentLocation.lng += (Math.random() - 0.5) * 0.001;
        
        // Update next stop distance
        const distance = (parseFloat(document.getElementById('nextStopDistance').textContent) - 0.1).toFixed(1);
        if (distance > 0) {
            document.getElementById('nextStopDistance').textContent = `${distance} km`;
        }
        
        console.log('Live data updated:', this.currentLocation);
    }

    setupNotifications() {
        // Setup periodic notifications
        setTimeout(() => {
            this.showNotification('New passenger request received');
        }, 30000);
        
        setTimeout(() => {
            this.showNotification('Traffic alert: Heavy traffic ahead');
        }, 60000);
    }

    showNotification(message) {
        const toast = document.getElementById('notificationToast');
        const messageElement = document.getElementById('toastMessage');
        
        messageElement.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 5000);
    }

    startRoute() {
        if (this.routeStatus === 'pending') {
            this.routeStatus = 'active';
            document.getElementById('routeStatus').innerHTML = '<span class="status-badge active">Route Active</span>';
            document.getElementById('startRouteBtn').innerHTML = '<i class="fas fa-stop"></i> End Route';
            document.getElementById('startRouteBtn').onclick = () => this.endRoute();
            
            this.showNotification('Route started successfully!');
            
            // Update driver status to online
            document.getElementById('driverStatus').innerHTML = `
                <span class="status-indicator online"></span>
                <span>Active Route</span>
            `;
        }
    }

    endRoute() {
        if (confirm('Are you sure you want to end the current route?')) {
            this.routeStatus = 'completed';
            document.getElementById('routeStatus').innerHTML = '<span class="status-badge completed">Route Completed</span>';
            document.getElementById('startRouteBtn').innerHTML = '<i class="fas fa-check"></i> Route Completed';
            document.getElementById('startRouteBtn').disabled = true;
            
            this.showNotification('Route completed successfully!');
            
            // Update driver status back to online
            document.getElementById('driverStatus').innerHTML = `
                <span class="status-indicator online"></span>
                <span>Online</span>
            `;
        }
    }

    markArrived() {
        this.showNotification('Marked as arrived at stop');
        
        // Update route progress
        this.routeProgress += 20;
        if (this.routeProgress > 100) this.routeProgress = 100;
        
        document.getElementById('routeProgressFill').style.width = `${this.routeProgress}%`;
        document.getElementById('completedStops').textContent = Math.floor(this.routeProgress / 20);
        
        // Move passengers from pickup to onboard
        if (this.activeTab === 'pickup' && this.pickupPassengers.length > 0) {
            const pickedUpPassenger = this.pickupPassengers.shift();
            this.onboardPassengers.push({
                ...pickedUpPassenger,
                location: "On Board",
                destination: "Office Campus"
            });
            
            this.loadPassengerData();
        }
    }
}

// Global Functions
function startRoute() {
    driverDashboard.startRoute();
}

function showMap() {
    document.getElementById('mapModal').classList.add('active');
}

function closeMap() {
    document.getElementById('mapModal').classList.remove('active');
}

function getCurrentLocation() {
    driverDashboard.showNotification('Getting current location...');
    
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                driverDashboard.currentLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                driverDashboard.showNotification('Location updated successfully');
            },
            (error) => {
                driverDashboard.showNotification('Unable to get location');
            }
        );
    } else {
        driverDashboard.showNotification('Geolocation not supported');
    }
}

function markArrived() {
    driverDashboard.markArrived();
}

function openNavigation() {
    // In real implementation, this would open navigation app
    driverDashboard.showNotification('Opening navigation...');
    
    // For demo, open Google Maps
    const destination = encodeURIComponent(driverDashboard.driverData.nextStop.name);
    const url = `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
    window.open(url, '_blank');
}

function showPassengerTab(tabType) {
    driverDashboard.showPassengerTab(tabType);
}

function callPassenger(phone) {
    // In real implementation, this would initiate a call
    driverDashboard.showNotification(`Calling ${phone}...`);
    window.open(`tel:${phone}`);
}

function messagePassenger(phone) {
    // In real implementation, this would open messaging app
    driverDashboard.showNotification(`Opening message to ${phone}...`);
    window.open(`sms:${phone}`);
}

function emergencyCall() {
    if (confirm('This will contact emergency services. Do you want to continue?')) {
        driverDashboard.showNotification('Connecting to emergency services...');
        // In real implementation, this would contact emergency services
        window.open('tel:112'); // European emergency number, use 911 for US
    }
}

function contactSupport() {
    driverDashboard.showNotification('Connecting to FleetCabs support...');
    // In real implementation, this would contact company support
    window.open('tel:+918001234567');
}

function reportIssue() {
    const issue = prompt('Please describe the issue:');
    if (issue && issue.trim()) {
        driverDashboard.showNotification('Issue reported successfully');
        console.log('Issue reported:', issue);
        // In real implementation, this would send the issue to backend
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        // End any active route
        if (driverDashboard.routeStatus === 'active') {
            if (confirm('You have an active route. Do you still want to logout?')) {
                window.location.href = 'company-login.html';
            }
        } else {
            window.location.href = 'company-login.html';
        }
    }
}

// Initialize dashboard when page loads
let driverDashboard;
document.addEventListener('DOMContentLoaded', function() {
    driverDashboard = new DriverDashboard();
    console.log('Driver Dashboard initialized successfully');
});

// Handle online/offline status
window.addEventListener('online', function() {
    document.getElementById('driverStatus').innerHTML = `
        <span class="status-indicator online"></span>
        <span>Online</span>
    `;
    driverDashboard.showNotification('Connection restored');
});

window.addEventListener('offline', function() {
    document.getElementById('driverStatus').innerHTML = `
        <span class="status-indicator offline"></span>
        <span>Offline</span>
    `;
    driverDashboard.showNotification('Connection lost - Working offline');
});

// Handle page visibility for battery optimization
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        console.log('Page hidden - Reducing update frequency');
    } else {
        console.log('Page visible - Resuming normal updates');
        driverDashboard.updateLiveData();
    }
});

// Prevent accidental page refresh
window.addEventListener('beforeunload', function(e) {
    if (driverDashboard && driverDashboard.routeStatus === 'active') {
        e.preventDefault();
        e.returnValue = 'You have an active route. Are you sure you want to leave?';
        return e.returnValue;
    }
});