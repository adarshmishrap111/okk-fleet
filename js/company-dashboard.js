// Company Dashboard JavaScript
class CompanyDashboard {
    constructor() {
        this.currentSection = 'dashboard';
        this.companyData = this.loadCompanyData();
        this.init();
    }

    init() {
        this.updateCurrentTime();
        this.loadDashboardData();
        this.loadSchedule();
        this.loadVehicleStatus();
        this.loadDrivers();
        this.loadPassengers();
        this.loadRoutes();
        this.loadBookings();
        this.setupEventListeners();
        
        // Update time every minute
        setInterval(() => this.updateCurrentTime(), 60000);
        
        // Refresh live tracking every 30 seconds
        setInterval(() => this.refreshLiveData(), 30000);
    }

    loadCompanyData() {
        // In real implementation, this would come from backend
        return {
            companyName: "Tech Solutions Pvt Ltd",
            managerName: "Rahul Sharma",
            totalVehicles: 12,
            totalEmployees: 245,
            activeTrips: 8,
            completedTrips: 156
        };
    }

    updateCurrentTime() {
        const now = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        
        const timeElement = document.getElementById('currentTime');
        if (timeElement) {
            timeElement.textContent = now.toLocaleDateString('en-US', options);
        }
    }

    loadDashboardData() {
        // Update stats cards
        document.getElementById('totalVehicles').textContent = this.companyData.totalVehicles;
        document.getElementById('totalEmployees').textContent = this.companyData.totalEmployees;
        document.getElementById('activeTrips').textContent = this.companyData.activeTrips;
        document.getElementById('completedTrips').textContent = this.companyData.completedTrips;
        
        // Update company and manager name
        document.getElementById('companyName').textContent = this.companyData.companyName;
        document.getElementById('managerName').textContent = this.companyData.managerName;
    }

    loadSchedule() {
        const scheduleData = [
            {
                time: "08:00 AM",
                title: "Morning Pickup Route 1",
                description: "Electronics City to Office Campus"
            },
            {
                time: "08:30 AM",
                title: "Morning Pickup Route 2",
                description: "Whitefield to Office Campus"
            },
            {
                time: "06:00 PM",
                title: "Evening Drop Route 1",
                description: "Office Campus to Electronics City"
            },
            {
                time: "06:30 PM",
                title: "Evening Drop Route 2",
                description: "Office Campus to Whitefield"
            }
        ];

        const scheduleList = document.getElementById('scheduleList');
        if (scheduleList) {
            scheduleList.innerHTML = scheduleData.map(item => `
                <div class="schedule-item">
                    <div class="schedule-time">${item.time}</div>
                    <div class="schedule-details">
                        <h4>${item.title}</h4>
                        <p>${item.description}</p>
                    </div>
                </div>
            `).join('');
        }
    }

    loadVehicleStatus() {
        const vehicleData = [
            { id: "KA01AB1234", driver: "Ramesh Kumar", status: "active", location: "Electronics City" },
            { id: "KA01AB1235", driver: "Suresh Reddy", status: "active", location: "Whitefield" },
            { id: "KA01AB1236", driver: "Mahesh Singh", status: "idle", location: "Office Campus" },
            { id: "KA01AB1237", driver: "Ganesh Rao", status: "active", location: "Koramangala" },
            { id: "KA01AB1238", driver: "Lokesh Kumar", status: "offline", location: "Maintenance" }
        ];

        const vehicleList = document.getElementById('vehicleStatusList');
        if (vehicleList) {
            vehicleList.innerHTML = vehicleData.map(vehicle => `
                <div class="vehicle-status-item">
                    <div class="vehicle-info">
                        <h4>${vehicle.id}</h4>
                        <p>Driver: ${vehicle.driver}</p>
                        <p>Location: ${vehicle.location}</p>
                    </div>
                    <span class="status-badge status-${vehicle.status}">
                        ${vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1)}
                    </span>
                </div>
            `).join('');
        }

        // Update map markers
        const mapMarkers = document.getElementById('liveVehicleMarkers');
        if (mapMarkers) {
            mapMarkers.innerHTML = vehicleData.map((vehicle, index) => `
                <div class="vehicle-marker" style="position: absolute; top: ${20 + index * 50}px; left: ${50 + index * 80}px;">
                    <i class="fas fa-car" style="color: ${this.getStatusColor(vehicle.status)};"></i>
                    <span class="marker-label">${vehicle.id}</span>
                </div>
            `).join('');
        }
    }

    getStatusColor(status) {
        switch(status) {
            case 'active': return '#28a745';
            case 'idle': return '#ffc107';
            case 'offline': return '#dc3545';
            default: return '#6c757d';
        }
    }

    loadDrivers() {
        const driversData = [
            {
                name: "Ramesh Kumar",
                phone: "+91 9876543210",
                vehicle: "KA01AB1234",
                experience: "5 years",
                rating: 4.8,
                status: "Active"
            },
            {
                name: "Suresh Reddy",
                phone: "+91 9876543211",
                vehicle: "KA01AB1235",
                experience: "3 years",
                rating: 4.6,
                status: "Active"
            },
            {
                name: "Mahesh Singh",
                phone: "+91 9876543212",
                vehicle: "KA01AB1236",
                experience: "7 years",
                rating: 4.9,
                status: "Idle"
            },
            {
                name: "Ganesh Rao",
                phone: "+91 9876543213",
                vehicle: "KA01AB1237",
                experience: "4 years",
                rating: 4.7,
                status: "Active"
            }
        ];

        const driversGrid = document.getElementById('driversGrid');
        if (driversGrid) {
            driversGrid.innerHTML = driversData.map(driver => `
                <div class="driver-card">
                    <div class="driver-avatar">
                        <i class="fas fa-user"></i>
                    </div>
                    <h3>${driver.name}</h3>
                    <p><i class="fas fa-phone"></i> ${driver.phone}</p>
                    <p><i class="fas fa-car"></i> ${driver.vehicle}</p>
                    <p><i class="fas fa-clock"></i> ${driver.experience}</p>
                    <p><i class="fas fa-star"></i> ${driver.rating}/5.0</p>
                    <p><strong>Status:</strong> <span class="status-badge status-${driver.status.toLowerCase()}">${driver.status}</span></p>
                    <div class="driver-actions">
                        <button onclick="viewDriverDetails('${driver.name}')">
                            <i class="fas fa-eye"></i> View
                        </button>
                        <button onclick="assignRoute('${driver.name}')">
                            <i class="fas fa-route"></i> Assign
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }

    loadPassengers() {
        const passengersData = [
            {
                id: "EMP001",
                name: "Priya Sharma",
                department: "Software Development",
                pickup: "Electronics City",
                route: "Route 1",
                status: "Active"
            },
            {
                id: "EMP002",
                name: "Amit Kumar",
                department: "Quality Assurance",
                pickup: "Whitefield",
                route: "Route 2",
                status: "Active"
            },
            {
                id: "EMP003",
                name: "Sneha Reddy",
                department: "HR",
                pickup: "Koramangala",
                route: "Route 3",
                status: "Inactive"
            },
            {
                id: "EMP004",
                name: "Vikram Singh",
                department: "Finance",
                pickup: "BTM Layout",
                route: "Route 1",
                status: "Active"
            }
        ];

        const passengersTableBody = document.getElementById('passengersTableBody');
        if (passengersTableBody) {
            passengersTableBody.innerHTML = passengersData.map(passenger => `
                <tr>
                    <td>${passenger.id}</td>
                    <td>${passenger.name}</td>
                    <td>${passenger.department}</td>
                    <td>${passenger.pickup}</td>
                    <td>${passenger.route}</td>
                    <td><span class="status-badge status-${passenger.status.toLowerCase()}">${passenger.status}</span></td>
                    <td>
                        <button onclick="editPassenger('${passenger.id}')" style="background: #17a2b8; color: white; border: none; padding: 5px 10px; border-radius: 4px; margin-right: 5px;">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="removePassenger('${passenger.id}')" style="background: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 4px;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `).join('');
        }
    }

    loadRoutes() {
        const routesData = [
            {
                name: "Route 1 - Electronics City",
                stops: [
                    "Office Campus",
                    "Silk Board Junction",
                    "BTM Layout",
                    "Electronics City Phase 1",
                    "Electronics City Phase 2"
                ],
                driver: "Ramesh Kumar",
                vehicle: "KA01AB1234",
                passengers: 15
            },
            {
                name: "Route 2 - Whitefield",
                stops: [
                    "Office Campus",
                    "Marathahalli",
                    "Brookfield",
                    "ITPL",
                    "Whitefield"
                ],
                driver: "Suresh Reddy",
                vehicle: "KA01AB1235",
                passengers: 12
            },
            {
                name: "Route 3 - Koramangala",
                stops: [
                    "Office Campus",
                    "HSR Layout",
                    "Koramangala 5th Block",
                    "Koramangala 8th Block"
                ],
                driver: "Ganesh Rao",
                vehicle: "KA01AB1237",
                passengers: 8
            }
        ];

        const routesContainer = document.getElementById('routesContainer');
        if (routesContainer) {
            routesContainer.innerHTML = routesData.map(route => `
                <div class="route-card">
                    <div class="route-header">
                        <h3>${route.name}</h3>
                        <span class="status-badge status-active">${route.passengers} Passengers</span>
                    </div>
                    <div class="route-stops">
                        ${route.stops.map(stop => `
                            <div class="stop-item">
                                <i class="fas fa-map-marker-alt"></i>
                                ${stop}
                            </div>
                        `).join('')}
                    </div>
                    <p><strong>Driver:</strong> ${route.driver}</p>
                    <p><strong>Vehicle:</strong> ${route.vehicle}</p>
                    <div class="driver-actions">
                        <button onclick="editRoute('${route.name}')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button onclick="trackRoute('${route.name}')">
                            <i class="fas fa-eye"></i> Track
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }

    loadBookings() {
        const bookingsData = [
            {
                id: "BK001",
                employee: "Priya Sharma",
                datetime: "2024-01-15 08:00 AM",
                route: "Route 1",
                driver: "Ramesh Kumar",
                status: "confirmed"
            },
            {
                id: "BK002",
                employee: "Amit Kumar",
                datetime: "2024-01-15 08:30 AM",
                route: "Route 2",
                driver: "Suresh Reddy",
                status: "pending"
            },
            {
                id: "BK003",
                employee: "Sneha Reddy",
                datetime: "2024-01-15 06:00 PM",
                route: "Route 3",
                driver: "Ganesh Rao",
                status: "completed"
            }
        ];

        const bookingsTableBody = document.getElementById('bookingsTableBody');
        if (bookingsTableBody) {
            bookingsTableBody.innerHTML = bookingsData.map(booking => `
                <tr>
                    <td>${booking.id}</td>
                    <td>${booking.employee}</td>
                    <td>${booking.datetime}</td>
                    <td>${booking.route}</td>
                    <td>${booking.driver}</td>
                    <td><span class="status-badge status-${booking.status}">${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</span></td>
                    <td>
                        <button onclick="viewBooking('${booking.id}')" style="background: #17a2b8; color: white; border: none; padding: 5px 10px; border-radius: 4px; margin-right: 5px;">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button onclick="updateBookingStatus('${booking.id}')" style="background: #28a745; color: white; border: none; padding: 5px 10px; border-radius: 4px;">
                            <i class="fas fa-check"></i>
                        </button>
                    </td>
                </tr>
            `).join('');
        }
    }

    setupEventListeners() {
        // Booking filter
        const bookingFilter = document.getElementById('bookingStatusFilter');
        if (bookingFilter) {
            bookingFilter.addEventListener('change', (e) => {
                this.filterBookings(e.target.value);
            });
        }
    }

    filterBookings(status) {
        // In real implementation, this would filter the bookings data
        console.log(`Filtering bookings by status: ${status}`);
        this.loadBookings(); // Reload with filtered data
    }

    refreshLiveData() {
        // Refresh live tracking data
        this.loadVehicleStatus();
        console.log('Live data refreshed');
    }

    // Method to show different sections
    showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.dashboard-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show selected section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            targetSection.classList.add('slide-in');
        }
        
        // Update navigation
        document.querySelectorAll('.company-nav a').forEach(link => {
            link.classList.remove('active');
        });
        
        document.querySelector(`[onclick="showSection('${sectionId}')"]`).classList.add('active');
        this.currentSection = sectionId;
    }
}

// Global Functions for Button Actions
function assignDriver() {
    alert('Assign Driver functionality - In development');
}

function createRoute() {
    alert('Create Route functionality - In development');
}

function viewLiveTracking() {
    showSection('live-tracking');
}

function generateReport() {
    showSection('reports');
}

function refreshTracking() {
    dashboard.refreshLiveData();
    alert('Live tracking refreshed!');
}

function addDriver() {
    alert('Add Driver functionality - In development');
}

function addPassenger() {
    alert('Add Employee functionality - In development');
}

function createNewRoute() {
    alert('Create New Route functionality - In development');
}

function generateCompanyReport() {
    const reportType = document.getElementById('reportType').value;
    alert(`Generating ${reportType} report - In development`);
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        window.location.href = 'company-login.html';
    }
}

// Driver management functions
function viewDriverDetails(driverName) {
    alert(`Viewing details for ${driverName} - In development`);
}

function assignRoute(driverName) {
    alert(`Assigning route to ${driverName} - In development`);
}

// Passenger management functions
function editPassenger(passengerId) {
    alert(`Editing passenger ${passengerId} - In development`);
}

function removePassenger(passengerId) {
    if (confirm(`Are you sure you want to remove passenger ${passengerId}?`)) {
        alert(`Passenger ${passengerId} removed - In development`);
    }
}

// Route management functions
function editRoute(routeName) {
    alert(`Editing ${routeName} - In development`);
}

function trackRoute(routeName) {
    alert(`Tracking ${routeName} - In development`);
    showSection('live-tracking');
}

// Booking management functions
function viewBooking(bookingId) {
    alert(`Viewing booking ${bookingId} - In development`);
}

function updateBookingStatus(bookingId) {
    alert(`Updating status for booking ${bookingId} - In development`);
}

// Make showSection globally available
function showSection(sectionId) {
    dashboard.showSection(sectionId);
}

// Initialize dashboard when page loads
let dashboard;
document.addEventListener('DOMContentLoaded', function() {
    dashboard = new CompanyDashboard();
    console.log('Company Dashboard initialized successfully');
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