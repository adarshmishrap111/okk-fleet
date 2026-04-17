// Passenger Dashboard JavaScript
class PassengerDashboard {
    constructor() {
        this.passengerData = this.loadPassengerData();
        this.rideStatus = 'waiting';
        this.currentLocation = { lat: 12.9716, lng: 77.5946 }; // Bangalore
        this.eta = { minutes: 5, distance: "2.3 km" };
        this.init();
    }

    init() {
        this.updateCurrentTime();
        this.loadDashboardData();
        this.loadSchedule();
        this.loadRideHistory();
        this.loadNotifications();
        this.setupLiveTracking();
        this.setupNotifications();
        
        // Update time every minute
        setInterval(() => this.updateCurrentTime(), 60000);
        
        // Update ETA and location every 15 seconds
        setInterval(() => this.updateLiveTracking(), 15000);
        
        // Simulate ride status updates
        setTimeout(() => this.updateRideStatus('confirmed'), 30000);
        setTimeout(() => this.updateRideStatus('enroute'), 60000);
    }

    loadPassengerData() {
        // In real implementation, this would come from backend
        return {
            passengerName: "Priya Sharma",
            employeeId: "EMP001",
            companyName: "Tech Solutions Pvt Ltd",
            department: "Software Development",
            currentRide: {
                route: "Route 1 - Electronics City",
                description: "Morning pickup from Electronics City to Office Campus",
                pickupTime: "8:15 AM",
                pickupLocation: "BTM Layout Metro Station",
                destination: "Office Campus",
                driver: {
                    name: "Ramesh Kumar",
                    vehicle: "KA01AB1234",
                    phone: "+91 9876543210",
                    rating: 4.8
                }
            }
        };
    }

    updateCurrentTime() {
        const now = new Date();
        const options = {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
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
        // Update passenger and company info
        document.getElementById('passengerName').textContent = this.passengerData.passengerName;
        document.getElementById('companyName').textContent = this.passengerData.companyName;
        
        // Update current ride information
        const ride = this.passengerData.currentRide;
        document.getElementById('currentRoute').textContent = ride.route;
        document.getElementById('routeDescription').textContent = ride.description;
        document.getElementById('pickupTime').textContent = ride.pickupTime;
        document.getElementById('pickupLocation').textContent = ride.pickupLocation;
        document.getElementById('destination').textContent = ride.destination;
        
        // Update driver information
        document.getElementById('driverName').textContent = ride.driver.name;
        document.getElementById('vehicleNumber').textContent = ride.driver.vehicle;
        document.getElementById('driverRating').textContent = ride.driver.rating;
        
        // Update ETA
        document.getElementById('etaTime').textContent = this.eta.minutes + ' minutes';
        document.getElementById('etaDistance').textContent = this.eta.distance + ' away';
    }

    loadSchedule() {
        const scheduleData = [
            {
                time: "8:15 AM",
                title: "Morning Pickup",
                description: "BTM Layout Metro Station → Office Campus",
                status: "active"
            },
            {
                time: "6:00 PM",
                title: "Evening Drop",
                description: "Office Campus → BTM Layout Metro Station",
                status: "scheduled"
            },
            {
                time: "7:30 PM",
                title: "Late Drop (Optional)",
                description: "Office Campus → BTM Layout Metro Station",
                status: "available"
            }
        ];

        const scheduleList = document.getElementById('scheduleList');
        if (scheduleList) {
            scheduleList.innerHTML = scheduleData.map(item => `
                <div class="schedule-item">
                    <div class="item-info">
                        <h4>${item.title}</h4>
                        <p>${item.time} • ${item.description}</p>
                    </div>
                    <span class="item-status status-badge ${item.status}">${item.status.charAt(0).toUpperCase() + item.status.slice(1)}</span>
                </div>
            `).join('');
        }
    }

    loadRideHistory() {
        const historyData = [
            {
                date: "2024-01-14",
                route: "Route 1 - Electronics City",
                time: "8:15 AM - 9:00 AM",
                driver: "Ramesh Kumar",
                status: "completed",
                rating: 5
            },
            {
                date: "2024-01-13",
                route: "Route 1 - Electronics City",
                time: "8:20 AM - 9:05 AM",
                driver: "Ramesh Kumar",
                status: "completed",
                rating: 4
            },
            {
                date: "2024-01-12",
                route: "Route 1 - Electronics City",
                time: "8:15 AM - 8:58 AM",
                driver: "Suresh Reddy",
                status: "completed",
                rating: 5
            }
        ];

        const historyList = document.getElementById('historyList');
        if (historyList) {
            historyList.innerHTML = historyData.map(item => `
                <div class="history-item">
                    <div class="item-info">
                        <h4>${item.route}</h4>
                        <p>${item.date} • ${item.time}</p>
                        <p>Driver: ${item.driver} • ${'⭐'.repeat(item.rating)}</p>
                    </div>
                    <span class="item-status status-badge ${item.status}">${item.status.charAt(0).toUpperCase() + item.status.slice(1)}</span>
                </div>
            `).join('');
        }
    }

    loadNotifications() {
        const notificationData = [
            {
                title: "Driver Assigned",
                message: "Ramesh Kumar has been assigned to your ride",
                time: "5 minutes ago",
                type: "info"
            },
            {
                title: "Route Update",
                message: "Your pickup time has been updated to 8:15 AM",
                time: "1 hour ago",
                type: "warning"
            },
            {
                title: "Ride Confirmed",
                message: "Your ride for today has been confirmed",
                time: "2 hours ago",
                type: "success"
            }
        ];

        const notificationList = document.getElementById('notificationList');
        if (notificationList) {
            notificationList.innerHTML = notificationData.map(item => `
                <div class="notification-item">
                    <div class="item-info">
                        <h4>${item.title}</h4>
                        <p>${item.message}</p>
                        <p><small>${item.time}</small></p>
                    </div>
                    <div class="notification-icon">
                        <i class="fas ${this.getNotificationIcon(item.type)}" style="color: ${this.getNotificationColor(item.type)};"></i>
                    </div>
                </div>
            `).join('');
        }
    }

    getNotificationIcon(type) {
        switch(type) {
            case 'info': return 'fa-info-circle';
            case 'warning': return 'fa-exclamation-triangle';
            case 'success': return 'fa-check-circle';
            case 'error': return 'fa-times-circle';
            default: return 'fa-bell';
        }
    }

    getNotificationColor(type) {
        switch(type) {
            case 'info': return '#17a2b8';
            case 'warning': return '#ffc107';
            case 'success': return '#28a745';
            case 'error': return '#dc3545';
            default: return '#6c757d';
        }
    }

    setupLiveTracking() {
        // Initialize live tracking
        this.updateLiveTracking();
    }

    updateLiveTracking() {
        // Simulate driver location updates
        if (this.rideStatus === 'enroute') {
            // Decrease ETA as driver approaches
            if (this.eta.minutes > 0) {
                this.eta.minutes = Math.max(0, this.eta.minutes - 1);
                this.eta.distance = (parseFloat(this.eta.distance) - 0.2).toFixed(1) + ' km';
                
                document.getElementById('etaTime').textContent = this.eta.minutes + ' minutes';
                document.getElementById('etaDistance').textContent = this.eta.distance + ' away';
                
                // Update progress bar
                const progress = Math.max(0, 100 - (this.eta.minutes * 10));
                document.getElementById('etaProgressFill').style.width = progress + '%';
            }
        }
        
        console.log('Live tracking updated:', this.eta);
    }

    updateRideStatus(newStatus) {
        this.rideStatus = newStatus;
        const statusElement = document.getElementById('rideStatus');
        const statusMessages = {
            'waiting': { text: 'Waiting for Pickup', class: 'waiting' },
            'confirmed': { text: 'Ride Confirmed', class: 'confirmed' },
            'enroute': { text: 'Driver En Route', class: 'enroute' },
            'arrived': { text: 'Driver Arrived', class: 'arrived' },
            'completed': { text: 'Ride Completed', class: 'completed' }
        };
        
        const status = statusMessages[newStatus];
        if (status && statusElement) {
            statusElement.innerHTML = `<span class="status-badge ${status.class}">${status.text}</span>`;
            this.showNotification(`Status updated: ${status.text}`);
        }
    }

    setupNotifications() {
        // Setup periodic notifications
        setTimeout(() => {
            this.showNotification('Driver is 3 minutes away from your location');
        }, 45000);
        
        setTimeout(() => {
            this.showNotification('Your driver has arrived at the pickup location');
            this.updateRideStatus('arrived');
        }, 120000);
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

    bookNewRide(formData) {
        // In real implementation, this would send data to backend
        console.log('Booking new ride:', formData);
        this.showNotification('Ride booked successfully! You will receive confirmation shortly.');
        
        // Simulate booking confirmation
        setTimeout(() => {
            this.showNotification('Ride confirmed! Driver will be assigned soon.');
        }, 3000);
    }

    shareLocation() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    const locationUrl = `https://www.google.com/maps?q=${lat},${lng}`;
                    
                    if (navigator.share) {
                        navigator.share({
                            title: 'My Current Location',
                            text: 'I am here - FleetCabs',
                            url: locationUrl
                        });
                    } else {
                        // Fallback for browsers without Web Share API
                        navigator.clipboard.writeText(locationUrl).then(() => {
                            this.showNotification('Location link copied to clipboard!');
                        });
                    }
                },
                (error) => {
                    this.showNotification('Unable to get your location');
                }
            );
        } else {
            this.showNotification('Geolocation is not supported by this browser');
        }
    }
}

// Global Functions
function bookRide() {
    document.getElementById('bookRideModal').classList.add('active');
    
    // Set default date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('rideDate').value = today;
}

function closeBookRideModal() {
    document.getElementById('bookRideModal').classList.remove('active');
}

function submitBooking(event) {
    event.preventDefault();
    
    const formData = {
        rideType: document.getElementById('rideType').value,
        rideDate: document.getElementById('rideDate').value,
        rideTime: document.getElementById('rideTime').value,
        pickupAddress: document.getElementById('pickupAddress').value,
        dropAddress: document.getElementById('dropAddress').value,
        rideNotes: document.getElementById('rideNotes').value
    };
    
    if (validateBookingForm(formData)) {
        passengerDashboard.bookNewRide(formData);
        closeBookRideModal();
        
        // Reset form
        document.querySelector('.booking-form').reset();
    }
}

function validateBookingForm(data) {
    if (!data.rideType || !data.rideDate || !data.rideTime || !data.pickupAddress || !data.dropAddress) {
        passengerDashboard.showNotification('Please fill in all required fields');
        return false;
    }
    
    const selectedDate = new Date(data.rideDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        passengerDashboard.showNotification('Please select a future date');
        return false;
    }
    
    return true;
}

function shareLocation() {
    passengerDashboard.shareLocation();
}

function emergencyContact() {
    document.getElementById('emergencyModal').classList.add('active');
}

function closeEmergencyModal() {
    document.getElementById('emergencyModal').classList.remove('active');
}

function callEmergency(number) {
    if (confirm(`This will call emergency services (${number}). Do you want to continue?`)) {
        passengerDashboard.showNotification('Connecting to emergency services...');
        window.open(`tel:${number}`);
    }
}

function callCompanyEmergency() {
    passengerDashboard.showNotification('Connecting to FleetCabs emergency support...');
    window.open('tel:+918001234567');
}

function shareEmergencyLocation() {
    passengerDashboard.showNotification('Sharing emergency location...');
    passengerDashboard.shareLocation();
    
    // Also send to emergency contacts
    setTimeout(() => {
        passengerDashboard.showNotification('Emergency location shared with contacts');
    }, 2000);
}

function alertEmergencyContacts() {
    if (confirm('This will send emergency alerts to your registered contacts. Continue?')) {
        passengerDashboard.showNotification('Emergency alerts sent to all contacts');
        
        // In real implementation, this would trigger backend emergency protocol
        console.log('Emergency alert triggered');
    }
}

function callDriver() {
    const driverPhone = passengerDashboard.passengerData.currentRide.driver.phone;
    passengerDashboard.showNotification(`Calling ${passengerDashboard.passengerData.currentRide.driver.name}...`);
    window.open(`tel:${driverPhone}`);
}

function messageDriver() {
    const driverPhone = passengerDashboard.passengerData.currentRide.driver.phone;
    passengerDashboard.showNotification(`Opening message to ${passengerDashboard.passengerData.currentRide.driver.name}...`);
    window.open(`sms:${driverPhone}`);
}

function rideHistory() {
    passengerDashboard.showNotification('Viewing ride history...');
    // Scroll to history section
    document.querySelector('.history-section').scrollIntoView({ behavior: 'smooth' });
}

function refreshSchedule() {
    passengerDashboard.showNotification('Refreshing schedule...');
    passengerDashboard.loadSchedule();
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        // Check if there's an active ride
        if (passengerDashboard.rideStatus === 'confirmed' || passengerDashboard.rideStatus === 'enroute') {
            if (confirm('You have an active ride. Do you still want to logout?')) {
                window.location.href = 'company-login.html';
            }
        } else {
            window.location.href = 'company-login.html';
        }
    }
}

// Initialize dashboard when page loads
let passengerDashboard;
document.addEventListener('DOMContentLoaded', function() {
    passengerDashboard = new PassengerDashboard();
    console.log('Passenger Dashboard initialized successfully');
});

// Handle online/offline status
window.addEventListener('online', function() {
    passengerDashboard.showNotification('Connection restored - Live tracking resumed');
});

window.addEventListener('offline', function() {
    passengerDashboard.showNotification('Connection lost - Working offline');
});

// Handle page visibility for battery optimization
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        console.log('Page hidden - Reducing update frequency');
    } else {
        console.log('Page visible - Resuming normal updates');
        passengerDashboard.updateLiveTracking();
    }
});

// Handle device orientation for mobile users
window.addEventListener('orientationchange', function() {
    setTimeout(() => {
        passengerDashboard.showNotification('Screen orientation changed');
    }, 100);
});

// Service Worker for offline functionality (future enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed: ', err);
            });
    });
}