// FleetCabs IoT Dashboard JavaScript

// Global variables
let iotUpdateInterval;
let vehicleData = {};
let analyticsData = {};

// Initialize IoT Dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeIoTDashboard();
    startRealTimeUpdates();
    initializeCharts();
    simulateIoTData();
});

// Initialize dashboard components
function initializeIoTDashboard() {
    console.log('FleetCabs IoT Dashboard initialized');
    
    // Initialize vehicle data
    vehicleData = {
        'DL-01-AB-1234': {
            type: 'Sedan',
            status: 'online',
            speed: 45,
            fuel: 68,
            engine_temp: 87,
            battery: 12.4,
            location: 'Sector 18, Noida',
            maintenance: { due: 2, type: 'Service' }
        },
        'DL-01-CD-5678': {
            type: 'SUV',
            status: 'maintenance',
            speed: 0,
            fuel: 45,
            engine_temp: 0,
            battery: 12.1,
            location: 'Service Center, Gurgaon',
            maintenance: { eta: 4, type: 'Under maintenance' }
        },
        'DL-01-EF-9012': {
            type: 'Electric Bus',
            status: 'online',
            speed: 38,
            battery_percent: 78,
            co2_emission: 0,
            passengers: { current: 12, capacity: 18 },
            location: 'IT Park, Noida',
            maintenance: { status: 'optimal' }
        }
    };
    
    // Add click events
    addEventListeners();
    
    // Initialize environmental progress animation
    animateProgressBars();
}

// Add event listeners
function addEventListeners() {
    // Track buttons
    document.querySelectorAll('.btn-track').forEach(btn => {
        btn.addEventListener('click', function() {
            const vehicleId = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            trackVehicleIoT(vehicleId);
        });
    });
    
    // Insight buttons
    document.querySelectorAll('.btn-insight').forEach(btn => {
        btn.addEventListener('click', function() {
            handleInsightAction(this.textContent.trim());
        });
    });
    
    // Vehicle cards hover effects
    document.querySelectorAll('.vehicle-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Start real-time updates
function startRealTimeUpdates() {
    // Update every 3 seconds
    iotUpdateInterval = setInterval(() => {
        updateVehicleSensors();
        updateAnalytics();
        updateEnvironmentalData();
    }, 3000);
    
    console.log('Real-time IoT updates started');
}

// Update vehicle sensor data
function updateVehicleSensors() {
    Object.keys(vehicleData).forEach(vehicleId => {
        const vehicle = vehicleData[vehicleId];
        
        if (vehicle.status === 'online') {
            // Simulate realistic sensor variations
            vehicle.speed = Math.max(0, vehicle.speed + (Math.random() - 0.5) * 10);
            vehicle.speed = Math.min(80, vehicle.speed);
            
            if (vehicle.fuel !== undefined) {
                vehicle.fuel = Math.max(10, vehicle.fuel - Math.random() * 0.5);
                vehicle.engine_temp = 85 + Math.random() * 10;
                vehicle.battery = 12.0 + Math.random() * 1.0;
            }
            
            if (vehicle.battery_percent !== undefined) {
                vehicle.battery_percent = Math.max(20, vehicle.battery_percent - Math.random() * 0.3);
            }
            
            if (vehicle.passengers) {
                vehicle.passengers.current = Math.max(0, 
                    Math.min(vehicle.passengers.capacity, 
                        vehicle.passengers.current + Math.floor((Math.random() - 0.5) * 4)
                    )
                );
            }
        }
    });
    
    // Update UI with new sensor data
    updateSensorDisplay();
}

// Update sensor display in UI
function updateSensorDisplay() {
    document.querySelectorAll('.vehicle-card').forEach((card, index) => {
        const vehicleIds = Object.keys(vehicleData);
        if (index < vehicleIds.length) {
            const vehicleId = vehicleIds[index];
            const vehicle = vehicleData[vehicleId];
            
            // Update speed
            const speedElement = card.querySelector('.sensor-item:first-child .value');
            if (speedElement && vehicle.speed !== undefined) {
                speedElement.textContent = Math.round(vehicle.speed);
            }
            
            // Update fuel/battery
            const fuelElements = card.querySelectorAll('.sensor-data .value');
            if (vehicle.fuel !== undefined && fuelElements[1]) {
                fuelElements[1].textContent = Math.round(vehicle.fuel) + '%';
            }
            
            if (vehicle.battery_percent !== undefined && fuelElements[0]) {
                fuelElements[0].textContent = Math.round(vehicle.battery_percent) + '%';
            }
            
            // Update engine temp
            const engineElement = card.querySelector('.sensor-row:last-child .sensor-item:first-child .value');
            if (engineElement && vehicle.engine_temp !== undefined) {
                engineElement.textContent = Math.round(vehicle.engine_temp) + '°C';
            }
            
            // Update passengers for electric bus
            if (vehicle.passengers) {
                const passengerElement = card.querySelector('.sensor-row:last-child .sensor-item:last-child .value');
                if (passengerElement) {
                    passengerElement.textContent = `${vehicle.passengers.current}/${vehicle.passengers.capacity}`;
                }
            }
        }
    });
}

// Update analytics data
function updateAnalytics() {
    // Simulate analytics improvements
    analyticsData.fuelEfficiency = 14.5 + (Math.random() - 0.5) * 0.5;
    analyticsData.uptime = 96.8 + (Math.random() - 0.5) * 0.5;
    analyticsData.carbonSavings = 245 + Math.random() * 10;
    
    // Update analytics display
    const fuelEfficiencyElement = document.querySelector('.metric-item:first-child .metric-value');
    if (fuelEfficiencyElement) {
        fuelEfficiencyElement.innerHTML = `${analyticsData.fuelEfficiency.toFixed(1)} <span>km/l</span>`;
    }
    
    const uptimeElement = document.querySelector('.metric-item:nth-child(2) .metric-value');
    if (uptimeElement) {
        uptimeElement.innerHTML = `${analyticsData.uptime.toFixed(1)}<span>%</span>`;
    }
    
    const carbonElement = document.querySelector('.metric-item:last-child .metric-value');
    if (carbonElement) {
        carbonElement.innerHTML = `${Math.round(analyticsData.carbonSavings)}<span>kg CO₂</span>`;
    }
}

// Update environmental data
function updateEnvironmentalData() {
    // Simulate environmental progress
    const currentSavings = 2.4 + (Math.random() - 0.5) * 0.2;
    const treesEquivalent = Math.round(currentSavings * 6.25);
    
    // Update environmental stats
    const savingsElement = document.querySelector('.impact-stats .stat:first-child .value');
    if (savingsElement) {
        savingsElement.textContent = `${currentSavings.toFixed(1)} tons`;
    }
    
    const treesElement = document.querySelector('.impact-stats .stat:last-child .value');
    if (treesElement) {
        treesElement.textContent = `${treesEquivalent} Trees`;
    }
}

// Track vehicle function
function trackVehicleIoT(vehicleId) {
    console.log(`Tracking vehicle: ${vehicleId}`);
    
    // Create tracking modal
    const modal = document.createElement('div');
    modal.className = 'tracking-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>🚗 Live Vehicle Tracking</h3>
                <button class="close-modal" onclick="closeTrackingModal()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="vehicle-info-detailed">
                    <h4>${vehicleId}</h4>
                    <p class="vehicle-type">${vehicleData[vehicleId]?.type || 'Vehicle'}</p>
                </div>
                
                <div class="live-map-placeholder">
                    <div class="map-container">
                        <div class="vehicle-marker">
                            <i class="fas fa-car"></i>
                        </div>
                        <div class="route-line"></div>
                        <div class="location-info">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${vehicleData[vehicleId]?.location || 'Unknown Location'}</span>
                        </div>
                    </div>
                </div>
                
                <div class="live-telemetry">
                    <div class="telemetry-grid">
                        <div class="telemetry-item">
                            <i class="fas fa-tachometer-alt"></i>
                            <span class="label">Speed</span>
                            <span class="value" id="live-speed">${Math.round(vehicleData[vehicleId]?.speed || 0)} km/h</span>
                        </div>
                        <div class="telemetry-item">
                            <i class="fas fa-route"></i>
                            <span class="label">Distance</span>
                            <span class="value">12.5 km</span>
                        </div>
                        <div class="telemetry-item">
                            <i class="fas fa-clock"></i>
                            <span class="label">ETA</span>
                            <span class="value">15 min</span>
                        </div>
                        <div class="telemetry-item">
                            <i class="fas fa-users"></i>
                            <span class="label">Status</span>
                            <span class="value status-indicator ${vehicleData[vehicleId]?.status}">${vehicleData[vehicleId]?.status || 'Unknown'}</span>
                        </div>
                    </div>
                </div>
                
                <div class="tracking-controls">
                    <button class="btn-control" onclick="centerOnVehicle('${vehicleId}')">
                        <i class="fas fa-crosshairs"></i> Center on Vehicle
                    </button>
                    <button class="btn-control" onclick="showRoute('${vehicleId}')">
                        <i class="fas fa-route"></i> Show Route
                    </button>
                    <button class="btn-control emergency" onclick="emergencyAlert('${vehicleId}')">
                        <i class="fas fa-exclamation-triangle"></i> Emergency
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles
    const modalStyles = `
        <style>
            .tracking-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                backdrop-filter: blur(10px);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: modalFadeIn 0.3s ease;
            }
            
            @keyframes modalFadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            .modal-content {
                background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
                border: 1px solid #ff9800;
                border-radius: 20px;
                width: 90%;
                max-width: 600px;
                max-height: 90vh;
                overflow-y: auto;
                animation: modalSlideIn 0.3s ease;
            }
            
            @keyframes modalSlideIn {
                from { transform: translateY(-50px) scale(0.9); }
                to { transform: translateY(0) scale(1); }
            }
            
            .modal-header {
                padding: 1.5rem;
                border-bottom: 1px solid rgba(255, 152, 0, 0.3);
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .modal-header h3 {
                color: #ff9800;
                margin: 0;
                font-size: 1.3rem;
            }
            
            .close-modal {
                background: none;
                border: none;
                color: #ff9800;
                font-size: 1.5rem;
                cursor: pointer;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s ease;
            }
            
            .close-modal:hover {
                background: rgba(255, 152, 0, 0.2);
                transform: rotate(90deg);
            }
            
            .modal-body {
                padding: 1.5rem;
            }
            
            .vehicle-info-detailed {
                text-align: center;
                margin-bottom: 1.5rem;
            }
            
            .vehicle-info-detailed h4 {
                color: #ffffff;
                margin: 0;
                font-size: 1.2rem;
            }
            
            .vehicle-info-detailed .vehicle-type {
                color: #b0bec5;
                font-size: 0.9rem;
            }
            
            .live-map-placeholder {
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 152, 0, 0.3);
                border-radius: 15px;
                height: 200px;
                margin-bottom: 1.5rem;
                position: relative;
                overflow: hidden;
            }
            
            .map-container {
                width: 100%;
                height: 100%;
                background: linear-gradient(45deg, #263238, #37474f);
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .vehicle-marker {
                position: absolute;
                color: #ff9800;
                font-size: 2rem;
                animation: vehiclePulse 2s infinite;
            }
            
            @keyframes vehiclePulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.1); }
            }
            
            .route-line {
                position: absolute;
                top: 50%;
                left: 20%;
                right: 20%;
                height: 2px;
                background: linear-gradient(90deg, transparent, #00bcd4, transparent);
                animation: routeFlow 3s infinite;
            }
            
            @keyframes routeFlow {
                0% { transform: scaleX(0); }
                50% { transform: scaleX(1); }
                100% { transform: scaleX(0); }
            }
            
            .location-info {
                position: absolute;
                bottom: 10px;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(0, 0, 0, 0.7);
                color: #00bcd4;
                padding: 0.5rem 1rem;
                border-radius: 20px;
                font-size: 0.8rem;
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
            
            .live-telemetry {
                margin-bottom: 1.5rem;
            }
            
            .telemetry-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 1rem;
            }
            
            .telemetry-item {
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 12px;
                padding: 1rem;
                text-align: center;
            }
            
            .telemetry-item i {
                color: #ff9800;
                font-size: 1.2rem;
                margin-bottom: 0.5rem;
            }
            
            .telemetry-item .label {
                display: block;
                color: #b0bec5;
                font-size: 0.8rem;
                margin-bottom: 0.3rem;
            }
            
            .telemetry-item .value {
                color: #ffffff;
                font-weight: 600;
                font-size: 1rem;
            }
            
            .status-indicator.online {
                color: #4caf50;
            }
            
            .status-indicator.maintenance {
                color: #ff9800;
            }
            
            .tracking-controls {
                display: flex;
                gap: 1rem;
                flex-wrap: wrap;
            }
            
            .btn-control {
                flex: 1;
                background: linear-gradient(45deg, #00bcd4, #0097a7);
                color: white;
                border: none;
                padding: 0.8rem 1rem;
                border-radius: 12px;
                cursor: pointer;
                font-weight: 600;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.5rem;
                min-width: 140px;
            }
            
            .btn-control:hover {
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(0, 188, 212, 0.4);
            }
            
            .btn-control.emergency {
                background: linear-gradient(45deg, #f44336, #d32f2f);
            }
            
            .btn-control.emergency:hover {
                box-shadow: 0 5px 15px rgba(244, 67, 54, 0.4);
            }
            
            @media (max-width: 600px) {
                .modal-content {
                    width: 95%;
                    margin: 1rem;
                }
                
                .telemetry-grid {
                    grid-template-columns: 1fr;
                }
                
                .tracking-controls {
                    flex-direction: column;
                }
                
                .btn-control {
                    min-width: auto;
                }
            }
        </style>
    `;
    
    document.head.insertAdjacentHTML('beforeend', modalStyles);
    
    // Start live updates for the tracking modal
    const liveUpdateInterval = setInterval(() => {
        const liveSpeedElement = document.getElementById('live-speed');
        if (liveSpeedElement && vehicleData[vehicleId]) {
            const newSpeed = Math.max(0, vehicleData[vehicleId].speed + (Math.random() - 0.5) * 5);
            liveSpeedElement.textContent = Math.round(newSpeed) + ' km/h';
            vehicleData[vehicleId].speed = newSpeed;
        }
    }, 2000);
    
    // Store interval ID for cleanup
    modal.dataset.updateInterval = liveUpdateInterval;
    
    // Show success message
    showNotification(`🎯 Now tracking ${vehicleId}`, 'success');
}

// Close tracking modal
function closeTrackingModal() {
    const modal = document.querySelector('.tracking-modal');
    if (modal) {
        // Clear the update interval
        const intervalId = modal.dataset.updateInterval;
        if (intervalId) {
            clearInterval(parseInt(intervalId));
        }
        
        modal.style.animation = 'modalFadeOut 0.3s ease forwards';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// Control functions
function centerOnVehicle(vehicleId) {
    showNotification(`🎯 Centered on ${vehicleId}`, 'info');
}

function showRoute(vehicleId) {
    showNotification(`🗺️ Showing route for ${vehicleId}`, 'info');
}

function emergencyAlert(vehicleId) {
    showNotification(`🚨 Emergency alert sent for ${vehicleId}`, 'error');
}

// Handle insight actions
function handleInsightAction(action) {
    switch(action) {
        case 'Apply Suggestion':
            showNotification('✅ Route optimization suggestion applied!', 'success');
            break;
        case 'View Details':
            showNotification('📊 Weather impact details opened', 'info');
            break;
        case 'Schedule Training':
            showNotification('📚 Driver training session scheduled!', 'success');
            break;
        default:
            showNotification('Action completed!', 'info');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `iot-notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="close-notification" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add notification styles if not exists
    if (!document.querySelector('#notification-styles')) {
        const notificationStyles = `
            <style id="notification-styles">
                .iot-notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: rgba(0, 0, 0, 0.9);
                    backdrop-filter: blur(10px);
                    border-radius: 12px;
                    padding: 1rem;
                    border-left: 4px solid #00bcd4;
                    color: white;
                    z-index: 10001;
                    animation: slideInRight 0.3s ease;
                    min-width: 300px;
                    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
                }
                
                .iot-notification.success {
                    border-left-color: #4caf50;
                }
                
                .iot-notification.error {
                    border-left-color: #f44336;
                }
                
                .iot-notification.warning {
                    border-left-color: #ff9800;
                }
                
                .notification-content {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 1rem;
                }
                
                .close-notification {
                    background: none;
                    border: none;
                    color: white;
                    cursor: pointer;
                    font-size: 1.2rem;
                    padding: 0;
                    width: 20px;
                    height: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                
                @media (max-width: 480px) {
                    .iot-notification {
                        top: 10px;
                        right: 10px;
                        left: 10px;
                        min-width: auto;
                    }
                }
            </style>
        `;
        document.head.insertAdjacentHTML('beforeend', notificationStyles);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }
    }, 4000);
}

// Animate progress bars
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress');
    progressBars.forEach((bar, index) => {
        setTimeout(() => {
            bar.style.transition = 'width 1s ease';
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        }, index * 200);
    });
}

// Initialize charts (placeholder for future chart implementation)
function initializeCharts() {
    console.log('IoT Dashboard charts initialized');
    // Future: Initialize Chart.js or D3.js charts here
}

// Simulate IoT data updates
function simulateIoTData() {
    console.log('Starting IoT data simulation...');
    
    // Simulate sensor data fluctuations
    setInterval(() => {
        // Add some realistic data variations
        Object.keys(vehicleData).forEach(vehicleId => {
            const vehicle = vehicleData[vehicleId];
            if (vehicle.status === 'online') {
                // Simulate GPS location updates
                const locations = [
                    'Sector 18, Noida',
                    'DLF Phase 1, Gurgaon',
                    'Cyber City, Gurgaon',
                    'IT Park, Noida',
                    'Connaught Place, Delhi'
                ];
                
                if (Math.random() < 0.1) { // 10% chance to change location
                    vehicle.location = locations[Math.floor(Math.random() * locations.length)];
                }
            }
        });
    }, 10000); // Update every 10 seconds
}

// Clean up on page unload
window.addEventListener('beforeunload', function() {
    if (iotUpdateInterval) {
        clearInterval(iotUpdateInterval);
    }
});

// Additional modal styles for fade out animation
const additionalStyles = `
    <style>
        @keyframes modalFadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    </style>
`;
document.head.insertAdjacentHTML('beforeend', additionalStyles);

console.log('FleetCabs IoT Dashboard JavaScript loaded successfully!');