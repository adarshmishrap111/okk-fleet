// Admin Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize admin dashboard
    initializeAdmin();
    updateDateTime();
    setInterval(updateDateTime, 1000);
});

function initializeAdmin() {
    // Load initial data
    loadDashboardData();
    loadBookingsData();
    loadVehicleData();
    
    // Setup event listeners
    setupEventListeners();
}

function updateDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    document.getElementById('currentDateTime').textContent = now.toLocaleDateString('hi-IN', options);
}

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all menu items
    document.querySelectorAll('.admin-menu li').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Add active class to clicked menu item
    document.querySelector(`[onclick="showSection('${sectionId}')"]`).parentElement.classList.add('active');
    
    // Load section-specific data
    loadSectionData(sectionId);
}

function loadSectionData(sectionId) {
    switch(sectionId) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'bookings':
            loadBookingsData();
            break;
        case 'vehicles':
            loadVehicleData();
            break;
        case 'drivers':
            loadDriversData();
            break;
        case 'routes':
            loadRoutesData();
            break;
        case 'customers':
            loadCustomersData();
            break;
        case 'reports':
            loadReportsData();
            break;
    }
}

function loadDashboardData() {
    // Simulate loading dashboard data
    console.log('Loading dashboard data...');
    
    // Update stats with animation
    animateNumbers();
}

function animateNumbers() {
    const numbers = document.querySelectorAll('.stat-number');
    numbers.forEach(number => {
        const target = parseInt(number.textContent.replace(/[₹,]/g, ''));
        if (!isNaN(target)) {
            animateCounter(number, target);
        }
    });
}

function animateCounter(element, target) {
    const duration = 1000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (element.textContent.includes('₹')) {
            element.textContent = '₹' + Math.floor(current).toLocaleString('hi-IN');
        } else {
            element.textContent = Math.floor(current).toString();
        }
    }, 16);
}

function loadBookingsData() {
    // Simulate loading bookings data
    console.log('Loading bookings data...');
    
    // Apply filters
    applyBookingFilters();
}

function applyBookingFilters() {
    const statusFilter = document.getElementById('statusFilter');
    const dateFilter = document.getElementById('dateFilter');
    const searchFilter = document.getElementById('searchBooking');
    
    if (statusFilter) {
        statusFilter.addEventListener('change', filterBookings);
    }
    if (dateFilter) {
        dateFilter.addEventListener('change', filterBookings);
    }
    if (searchFilter) {
        searchFilter.addEventListener('input', filterBookings);
    }
}

function filterBookings() {
    const status = document.getElementById('statusFilter')?.value || '';
    const date = document.getElementById('dateFilter')?.value || '';
    const search = document.getElementById('searchBooking')?.value.toLowerCase() || '';
    
    const rows = document.querySelectorAll('#bookingsTableBody tr');
    
    rows.forEach(row => {
        const statusCell = row.querySelector('.status')?.textContent.toLowerCase() || '';
        const bookingId = row.cells[0]?.textContent.toLowerCase() || '';
        const customer = row.cells[1]?.textContent.toLowerCase() || '';
        const bookingDate = row.cells[4]?.textContent || '';
        
        let showRow = true;
        
        // Status filter
        if (status && !statusCell.includes(status)) {
            showRow = false;
        }
        
        // Search filter
        if (search && !bookingId.includes(search) && !customer.includes(search)) {
            showRow = false;
        }
        
        // Date filter (basic implementation)
        if (date && !bookingDate.includes(date)) {
            showRow = false;
        }
        
        row.style.display = showRow ? '' : 'none';
    });
}

function loadVehicleData() {
    console.log('Loading vehicles data...');
}

function loadDriversData() {
    console.log('Loading drivers data...');
}

function loadRoutesData() {
    console.log('Loading routes data...');
}

function loadCustomersData() {
    console.log('Loading customers data...');
}

function loadReportsData() {
    console.log('Loading reports data...');
}

// Booking Management Functions
function editBooking(bookingId) {
    alert(`Edit booking: ${bookingId}`);
    // Implementation for editing booking
}

function trackBooking(bookingId) {
    alert(`Track booking: ${bookingId} - Opening live tracking...`);
    // Implementation for tracking booking
}

function openNewBookingModal() {
    // Create and show new booking modal
    const modal = createModal('New Booking', getNewBookingForm());
    document.body.appendChild(modal);
    modal.style.display = 'flex';
}

function getNewBookingForm() {
    return `
        <form id="newBookingForm" onsubmit="submitNewBooking(event)">
            <div class="form-row">
                <div class="form-group">
                    <label for="customerName">Customer Name</label>
                    <input type="text" id="customerName" name="customerName" required>
                </div>
                <div class="form-group">
                    <label for="customerPhone">Phone Number</label>
                    <input type="tel" id="customerPhone" name="customerPhone" required>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="pickupLocation">Pickup Location</label>
                    <input type="text" id="pickupLocation" name="pickupLocation" required>
                </div>
                <div class="form-group">
                    <label for="dropLocation">Drop Location</label>
                    <input type="text" id="dropLocation" name="dropLocation" required>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="bookingDate">Date</label>
                    <input type="date" id="bookingDate" name="bookingDate" required>
                </div>
                <div class="form-group">
                    <label for="bookingTime">Time</label>
                    <input type="time" id="bookingTime" name="bookingTime" required>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="vehicleType">Vehicle Type</label>
                    <select id="vehicleType" name="vehicleType" required>
                        <option value="">Select Vehicle</option>
                        <option value="sedan">Sedan (4 seater)</option>
                        <option value="suv">SUV (7 seater)</option>
                        <option value="bus">Mini Bus (15+ seater)</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="passengers">Passengers</label>
                    <input type="number" id="passengers" name="passengers" min="1" max="50" required>
                </div>
            </div>
            <div class="form-group">
                <label for="specialInstructions">Special Instructions</label>
                <textarea id="specialInstructions" name="specialInstructions" rows="3"></textarea>
            </div>
            <div class="form-actions">
                <button type="button" onclick="closeModal()" class="btn-secondary">Cancel</button>
                <button type="submit" class="btn-primary">Create Booking</button>
            </div>
        </form>
    `;
}

function submitNewBooking(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const bookingData = Object.fromEntries(formData.entries());
    
    // Validate form data
    if (!validateBookingData(bookingData)) {
        return;
    }
    
    // Simulate booking creation
    const bookingId = generateBookingId();
    
    // Show success message
    showMessage(`Booking created successfully! ID: ${bookingId}`, 'success');
    
    // Close modal
    closeModal();
    
    // Refresh bookings table
    loadBookingsData();
}

function validateBookingData(data) {
    // Basic validation
    const required = ['customerName', 'customerPhone', 'pickupLocation', 'dropLocation', 'bookingDate', 'bookingTime', 'vehicleType', 'passengers'];
    
    for (let field of required) {
        if (!data[field]) {
            showMessage(`Please fill in ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`, 'error');
            return false;
        }
    }
    
    // Date validation
    const selectedDate = new Date(data.bookingDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        showMessage('Please select a future date', 'error');
        return false;
    }
    
    return true;
}

// Vehicle Management Functions
function trackVehicle(vehicleNumber) {
    alert(`Tracking vehicle: ${vehicleNumber}`);
    // Implementation for vehicle tracking
}

function editVehicle(vehicleNumber) {
    alert(`Edit vehicle: ${vehicleNumber}`);
    // Implementation for editing vehicle
}

function openNewVehicleModal() {
    const modal = createModal('Add New Vehicle', getNewVehicleForm());
    document.body.appendChild(modal);
    modal.style.display = 'flex';
}

function getNewVehicleForm() {
    return `
        <form id="newVehicleForm" onsubmit="submitNewVehicle(event)">
            <div class="form-row">
                <div class="form-group">
                    <label for="vehicleNumber">Vehicle Number</label>
                    <input type="text" id="vehicleNumber" name="vehicleNumber" placeholder="DL-01-AB-1234" required>
                </div>
                <div class="form-group">
                    <label for="vehicleModel">Vehicle Model</label>
                    <input type="text" id="vehicleModel" name="vehicleModel" required>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="vehicleTypeSelect">Vehicle Type</label>
                    <select id="vehicleTypeSelect" name="vehicleType" required>
                        <option value="">Select Type</option>
                        <option value="sedan">Sedan (4 seater)</option>
                        <option value="suv">SUV (7 seater)</option>
                        <option value="bus">Mini Bus (15+ seater)</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="capacity">Seating Capacity</label>
                    <input type="number" id="capacity" name="capacity" min="2" max="50" required>
                </div>
            </div>
            <div class="form-actions">
                <button type="button" onclick="closeModal()" class="btn-secondary">Cancel</button>
                <button type="submit" class="btn-primary">Add Vehicle</button>
            </div>
        </form>
    `;
}

function submitNewVehicle(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const vehicleData = Object.fromEntries(formData.entries());
    
    // Show success message
    showMessage(`Vehicle ${vehicleData.vehicleNumber} added successfully!`, 'success');
    
    // Close modal
    closeModal();
    
    // Refresh vehicles grid
    loadVehicleData();
}

// Utility Functions
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'admin-modal';
    modal.innerHTML = `
        <div class="admin-modal-content">
            <div class="modal-header">
                <h2>${title}</h2>
                <button type="button" onclick="closeModal()" class="close">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    return modal;
}

function closeModal() {
    const modal = document.querySelector('.admin-modal');
    if (modal) {
        modal.remove();
    }
}

function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.admin-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message admin-message ${type}`;
    messageDiv.textContent = message;
    
    // Add to top of main content
    const main = document.querySelector('.admin-main');
    main.insertBefore(messageDiv, main.firstChild);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

function generateBookingId() {
    return 'SP' + new Date().getFullYear() + 
           String(new Date().getMonth() + 1).padStart(2, '0') + 
           String(new Date().getDate()).padStart(2, '0') + 
           Math.floor(Math.random() * 1000);
}

// Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.admin-sidebar');
    
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('open');
        });
    }
    
    // Close modal on outside click
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('admin-modal')) {
            closeModal();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        // Clear session data
        localStorage.removeItem('adminSession');
        
        // Redirect to login page
        window.location.href = 'index.html';
    }
}

// Auto-refresh data every 30 seconds
setInterval(() => {
    const activeSection = document.querySelector('.admin-section.active');
    if (activeSection) {
        loadSectionData(activeSection.id);
    }
}, 30000);

// Export functions for global access
window.AdminDashboard = {
    showSection,
    editBooking,
    trackBooking,
    trackVehicle,
    editVehicle,
    logout,
    openNewBookingModal,
    openNewVehicleModal
};