// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navbar = document.querySelector('.navbar');

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Enhanced Booking Modal functionality
function openBookingModal() {
    // Remove existing modal if any
    const existingModal = document.querySelector('.enhanced-booking-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modal = document.createElement('div');
    modal.className = 'enhanced-booking-modal';
    modal.innerHTML = `
        <div class="enhanced-modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-calendar-alt"></i> Book Your Ride</h2>
                <button class="enhanced-close-btn" onclick="closeBookingModal()">&times;</button>
            </div>
            <form id="enhancedBookingForm" class="enhanced-booking-form">
                <div class="form-section">
                    <h3>Personal Information</h3>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="customerName">Full Name *</label>
                            <input type="text" id="customerName" placeholder="Enter your full name" required>
                        </div>
                        <div class="form-group">
                            <label for="customerEmail">Email Address *</label>
                            <input type="email" id="customerEmail" placeholder="your@email.com" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="customerPhone">Phone Number *</label>
                            <input type="tel" id="customerPhone" placeholder="+91 98765 43210" required>
                        </div>
                        <div class="form-group">
                            <label for="company">Company *</label>
                            <select id="company" required>
                                <option value="">Select Your Company</option>
                                <option value="1">Tech Solutions Pvt Ltd</option>
                                <option value="2">Digital Services Inc</option>
                                <option value="3">Call Center Pro</option>
                                <option value="4">IT Innovations Ltd</option>
                            </select>
                        </div>
                    </div>
                </div>
                
                <div class="form-section">
                    <h3>Trip Details</h3>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="serviceType">Service Type *</label>
                            <select id="serviceType" required>
                                <option value="">Select Service</option>
                                <option value="fixed_route">Fixed Route Shuttle</option>
                                <option value="door_to_door">Door to Door</option>
                                <option value="corporate_rental">Corporate Rental</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="passengers">Passengers *</label>
                            <input type="number" id="passengers" placeholder="Number of passengers" min="1" max="8" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="pickupLocation">Pickup Location *</label>
                            <input type="text" id="pickupLocation" placeholder="Enter pickup address" required>
                        </div>
                        <div class="form-group">
                            <label for="dropLocation">Drop Location *</label>
                            <input type="text" id="dropLocation" placeholder="Enter drop address" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="bookingDate">Pickup Date *</label>
                            <input type="date" id="bookingDate" required>
                        </div>
                        <div class="form-group">
                            <label for="bookingTime">Pickup Time *</label>
                            <input type="time" id="bookingTime" required>
                        </div>
                    </div>
                </div>
                
                <div class="form-section">
                    <h3>Additional Information</h3>
                    <div class="form-group">
                        <label for="specialRequirements">Special Requirements</label>
                        <textarea id="specialRequirements" placeholder="Any special requirements..." rows="3"></textarea>
                    </div>
                </div>
                
                <div class="form-actions">
                    <button type="button" class="btn-secondary" onclick="closeBookingModal()">Cancel</button>
                    <button type="submit" class="btn-primary" id="submitBooking">
                        <i class="fas fa-check"></i> Confirm Booking
                    </button>
                </div>
                
                <div id="bookingMessage" class="booking-message"></div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Set minimum date to today
    const dateInput = document.getElementById('bookingDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
    
    // Set default time to current + 2 hours
    const timeInput = document.getElementById('bookingTime');
    const now = new Date();
    now.setHours(now.getHours() + 2);
    timeInput.value = now.toTimeString().slice(0, 5);
    
    // Handle form submission
    document.getElementById('enhancedBookingForm').addEventListener('submit', handleEnhancedBookingSubmit);
}

function closeBookingModal() {
    const modal = document.querySelector('.enhanced-booking-modal');
    if (modal) {
        modal.remove();
    }
    document.body.style.overflow = 'auto';
}

// Enhanced booking submission
async function handleEnhancedBookingSubmit(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBooking');
    const messageDiv = document.getElementById('bookingMessage');
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;
    messageDiv.innerHTML = '';
    
    // Collect form data
    const formData = {
        name: document.getElementById('customerName').value,
        email: document.getElementById('customerEmail').value,
        phone: document.getElementById('customerPhone').value,
        company_id: document.getElementById('company').value,
        service_type: document.getElementById('serviceType').value,
        passengers: document.getElementById('passengers').value,
        pickup_location: document.getElementById('pickupLocation').value,
        drop_location: document.getElementById('dropLocation').value,
        booking_date: document.getElementById('bookingDate').value,
        booking_time: document.getElementById('bookingTime').value,
        special_requirements: document.getElementById('specialRequirements').value
    };
    
    try {
        // Simulate API call (in production, this would be your actual API)
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const bookingReference = 'FB' + Date.now().toString().slice(-8);
        showEnhancedSuccessMessage(bookingReference, formData);
        
    } catch (error) {
        console.error('Booking error:', error);
        showBookingError('Booking failed. Please try again.');
    }
    
    // Reset button
    submitBtn.innerHTML = '<i class="fas fa-check"></i> Confirm Booking';
    submitBtn.disabled = false;
}

function showEnhancedSuccessMessage(bookingReference, formData) {
    const messageDiv = document.getElementById('bookingMessage');
    messageDiv.innerHTML = `
        <div class="success-message">
            <div class="success-header">
                <i class="fas fa-check-circle"></i>
                <h3>Booking Confirmed!</h3>
            </div>
            <div class="booking-details">
                <p><strong>Booking Reference:</strong> ${bookingReference}</p>
                <p><strong>Service:</strong> ${formData.service_type}</p>
                <p><strong>Date & Time:</strong> ${formData.booking_date} at ${formData.booking_time}</p>
                <p><strong>Route:</strong> ${formData.pickup_location} → ${formData.drop_location}</p>
                <p><strong>Passengers:</strong> ${formData.passengers}</p>
            </div>
            <div class="success-actions">
                <p><i class="fas fa-envelope"></i> Confirmation email sent to ${formData.email}</p>
                <p><i class="fas fa-phone"></i> Our team will call you within 15 minutes</p>
                <p><i class="fas fa-map-marker-alt"></i> Live tracking will be available on booking day</p>
            </div>
        </div>
    `;
    
    // Auto close after 8 seconds
    setTimeout(() => {
        closeBookingModal();
    }, 8000);
}

function showBookingError(message) {
    const messageDiv = document.getElementById('bookingMessage');
    messageDiv.innerHTML = `
        <div class="error-message">
            <i class="fas fa-exclamation-triangle"></i>
            <p>${message}</p>
        </div>
    `;
}

// Demo request functionality
function openDemo() {
    alert('डेमो रिक्वेस्ट के लिए कृपया +91 98765 43210 पर कॉल करें या info@fleetcabs.com पर ईमेल भेजें।');
}

// Modal event listeners
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('bookingModal');
    const closeBtn = document.querySelector('.close');

    // Close modal when clicking the X button
    if (closeBtn) {
        closeBtn.addEventListener('click', closeBookingModal);
    }

    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeBookingModal();
        }
    });

    // Close modal when pressing Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            closeBookingModal();
        }
    });
});

// Form validation and submission
document.addEventListener('DOMContentLoaded', function() {
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactForm(this);
        });
    }

    // Booking Form
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleBookingForm(this);
        });
    }
});

// Contact form handler
function handleContactForm(form) {
    const formData = new FormData(form);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        service: formData.get('service'),
        message: formData.get('message')
    };

    // Basic validation
    if (!data.name || !data.email || !data.phone) {
        showMessage('कृपया सभी आवश्यक फील्ड भरें।', 'error');
        return;
    }

    if (!isValidEmail(data.email)) {
        showMessage('कृपया वैध ईमेल एड्रेस डालें।', 'error');
        return;
    }

    if (!isValidPhone(data.phone)) {
        showMessage('कृपया वैध फोन नंबर डालें।', 'error');
        return;
    }

    // Simulate form submission
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
        showMessage('आपका संदेश सफलतापूर्वक भेज दिया गया है। हम जल्द ही आपसे संपर्क करेंगे।', 'success');
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Booking form handler
function handleBookingForm(form) {
    const formData = new FormData(form);
    const data = {
        pickup: formData.get('pickup'),
        dropoff: formData.get('dropoff'),
        date: formData.get('date'),
        time: formData.get('time'),
        serviceType: formData.get('serviceType'),
        passengers: formData.get('passengers')
    };

    // Basic validation
    if (!data.pickup || !data.dropoff || !data.date || !data.time || !data.serviceType || !data.passengers) {
        showMessage('कृपया सभी फील्ड भरें।', 'error');
        return;
    }

    // Date validation
    const selectedDate = new Date(data.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        showMessage('कृपया आज के बाद की तारीख चुनें।', 'error');
        return;
    }

    // Passenger validation
    const maxPassengers = getMaxPassengers(data.serviceType);
    if (parseInt(data.passengers) > maxPassengers) {
        showMessage(`${data.serviceType} में अधिकतम ${maxPassengers} यात्री हो सकते हैं।`, 'error');
        return;
    }

    // Simulate booking submission
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Booking...';
    submitBtn.disabled = true;

    setTimeout(() => {
        const bookingId = generateBookingId();
        showMessage(`आपकी बुकिंग सफल हो गई है! बुकिंग ID: ${bookingId}. आपको कन्फर्मेशन कॉल आएगी।`, 'success');
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        closeBookingModal();
    }, 2000);
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

function getMaxPassengers(serviceType) {
    const limits = {
        'sedan': 4,
        'suv': 7,
        'bus': 50
    };
    return limits[serviceType] || 4;
}

function generateBookingId() {
    return 'SP' + Date.now().toString().slice(-8) + Math.floor(Math.random() * 100);
}

function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());

    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;

    // Add to form
    const activeForm = document.querySelector('form:not([style*="display: none"])');
    if (activeForm) {
        activeForm.insertBefore(messageDiv, activeForm.firstChild);
    }

    // Auto remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Intersection Observer for animations
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .feature, .testimonial');
    animateElements.forEach(el => observer.observe(el));
});

// Preload today's date in booking form
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateInput.min = tomorrow.toISOString().split('T')[0];
        dateInput.value = tomorrow.toISOString().split('T')[0];
    }
});

// Dynamic time validation
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('date');
    const timeInput = document.getElementById('time');
    
    if (dateInput && timeInput) {
        function updateTimeValidation() {
            const selectedDate = new Date(dateInput.value);
            const today = new Date();
            
            if (selectedDate.toDateString() === today.toDateString()) {
                // If today is selected, set minimum time to current time + 2 hours
                const minTime = new Date(today.getTime() + 2 * 60 * 60 * 1000);
                const hours = String(minTime.getHours()).padStart(2, '0');
                const minutes = String(minTime.getMinutes()).padStart(2, '0');
                timeInput.min = `${hours}:${minutes}`;
            } else {
                timeInput.min = '06:00';
            }
        }
        
        dateInput.addEventListener('change', updateTimeValidation);
        updateTimeValidation(); // Run on page load
    }
});

// Auto-complete for locations (basic implementation)
document.addEventListener('DOMContentLoaded', function() {
    const pickupInput = document.getElementById('pickup');
    const dropoffInput = document.getElementById('dropoff');
    
    const commonLocations = [
        'Airport',
        'Railway Station',
        'Bus Stand',
        'IT Park',
        'Corporate Office',
        'Call Center Hub',
        'Business District',
        'Shopping Mall',
        'Hospital',
        'University'
    ];
    
    function addAutoComplete(input) {
        if (!input) return;
        
        input.addEventListener('input', function() {
            const value = this.value.toLowerCase();
            if (value.length < 2) return;
            
            // Simple autocomplete logic
            const suggestions = commonLocations.filter(location => 
                location.toLowerCase().includes(value)
            );
            
            // You can implement a dropdown here
            console.log('Suggestions:', suggestions);
        });
    }
    
    addAutoComplete(pickupInput);
    addAutoComplete(dropoffInput);
});

// Live tracking simulation (for demo purposes)
function simulateLiveTracking() {
    const trackingData = {
        vehicleNumber: 'DL-01-AB-1234',
        driverName: 'राम कुमार',
        driverPhone: '+91 98765 43210',
        currentLocation: 'सेक्टर 18, नोएडा',
        estimatedArrival: '10 minutes',
        status: 'On the way'
    };
    
    console.log('Live Tracking Data:', trackingData);
    return trackingData;
}

// Auto-sliding banner functionality
let slideIndex = 1;
let slideInterval;

function showSlides(n) {
    const slides = document.querySelectorAll('.banner-slide');
    const dots = document.querySelectorAll('.dot');
    
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (slides[slideIndex - 1]) {
        slides[slideIndex - 1].classList.add('active');
    }
    if (dots[slideIndex - 1]) {
        dots[slideIndex - 1].classList.add('active');
    }
}

function currentSlide(n) {
    clearInterval(slideInterval);
    slideIndex = n;
    showSlides(slideIndex);
    startAutoSlide();
}

function nextSlide() {
    slideIndex++;
    showSlides(slideIndex);
}

function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 3000); // Change slide every 3 seconds - faster for continuous feeling
}

// Auto-typing effect for welcome message
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            if (text.charAt(i) === '\n') {
                element.innerHTML += '<br>';
            } else {
                element.innerHTML += text.charAt(i);
            }
            i++;
            setTimeout(type, speed);
        } else {
            // Restart typing after a pause for welcome text only
            if (element.id === 'welcomeText') {
                setTimeout(() => {
                    typeWriter(element, text, speed);
                }, 3000);
            }
        }
    }
    type();
}

// Counter animation function
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
            // Restart counter after a pause
            setTimeout(() => {
                animateCounter(element, target, duration);
            }, 5000);
        }
    }
    updateCounter();
}

// Initialize auto-sliding when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Start auto-typing welcome message
    const welcomeText = document.getElementById('welcomeText');
    if (welcomeText) {
        typeWriter(welcomeText, 'Welcome to FleetCabs', 150);
    }
    
    // Start auto-typing hero title
    const heroTitle = document.getElementById('heroTitle');
    if (heroTitle) {
        setTimeout(() => {
            typeWriter(heroTitle, 'Think Office Commute.\nThink FleetCabs', 100);
        }, 2000);
    }
    
    // Start auto-typing hero description
    const heroDescription = document.getElementById('heroDescription');
    if (heroDescription) {
        setTimeout(() => {
            typeWriter(heroDescription, 'Safe and reliable pickup & drop services for call centers and IT companies. Simplify your employee transportation with our years of experience.', 50);
        }, 8000);
    }
    
    // Start counter animations
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        animateCounter(counter, target);
    });
    
    // Initialize slider
    showSlides(slideIndex);
    startAutoSlide();
    
    // Don't pause auto-slide on hover - keep it continuous
    const banner = document.querySelector('.features-banner');
    if (banner) {
        // Remove hover pause to keep it always sliding
        // banner.addEventListener('mouseenter', () => clearInterval(slideInterval));
        // banner.addEventListener('mouseleave', startAutoSlide);
    }
});

// Live Camera Monitoring Function
function startLiveCamera() {
    const cameraModal = document.createElement('div');
    cameraModal.className = 'camera-modal';
    cameraModal.innerHTML = `
        <div class="camera-content">
            <div class="camera-header">
                <h3><i class="fas fa-video"></i> Live Camera Monitoring</h3>
                <button onclick="closeCameraModal()" class="close-btn">&times;</button>
            </div>
            <div class="camera-grid">
                <div class="camera-feed">
                    <div class="camera-placeholder">
                        <i class="fas fa-video"></i>
                        <p>Vehicle CAB-001</p>
                        <span class="status online">Live</span>
                    </div>
                </div>
                <div class="camera-feed">
                    <div class="camera-placeholder">
                        <i class="fas fa-video"></i>
                        <p>Vehicle CAB-002</p>
                        <span class="status online">Live</span>
                    </div>
                </div>
                <div class="camera-feed">
                    <div class="camera-placeholder">
                        <i class="fas fa-video"></i>
                        <p>Vehicle CAB-003</p>
                        <span class="status offline">Offline</span>
                    </div>
                </div>
                <div class="camera-feed">
                    <div class="camera-placeholder">
                        <i class="fas fa-video"></i>
                        <p>Vehicle CAB-004</p>
                        <span class="status online">Live</span>
                    </div>
                </div>
            </div>
            <div class="camera-controls">
                <button class="btn-primary" onclick="recordCamera()">
                    <i class="fas fa-circle"></i> Record
                </button>
                <button class="btn-secondary" onclick="takeScreenshot()">
                    <i class="fas fa-camera"></i> Screenshot
                </button>
                <button class="btn-warning" onclick="emergencyAlert()">
                    <i class="fas fa-exclamation-triangle"></i> Emergency
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(cameraModal);
}

function closeCameraModal() {
    const modal = document.querySelector('.camera-modal');
    if (modal) {
        modal.remove();
    }
}

function recordCamera() {
    alert('Recording started for all active cameras. Recording will be saved to secure server.');
}

function takeScreenshot() {
    alert('Screenshots captured from all active cameras and saved to gallery.');
}

function emergencyAlert() {
    alert('Emergency alert sent to all vehicles and control center! Emergency services notified.');
}

// Enhanced Live Tracking Function with Backend Integration
async function startLiveTracking() {
    const trackingModal = document.createElement('div');
    trackingModal.className = 'tracking-modal';
    trackingModal.innerHTML = `
        <div class="tracking-content">
            <div class="tracking-header">
                <h3><i class="fas fa-map-marker-alt"></i> Live GPS Tracking</h3>
                <button onclick="closeTrackingModal()" class="close-btn">&times;</button>
            </div>
            <div class="tracking-map">
                <div class="map-placeholder">
                    <i class="fas fa-map"></i>
                    <p>Loading Real-time GPS Data...</p>
                    <div class="vehicle-markers" id="vehicleMarkers">
                        <!-- Vehicle markers will be populated dynamically -->
                    </div>
                </div>
            </div>
            <div class="tracking-info">
                <div class="vehicle-list" id="vehicleList">
                    <div class="loading">Loading vehicle data...</div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(trackingModal);
    
    // Load real vehicle data
    await loadVehicleTracking();
}

// Load vehicle tracking data from backend
async function loadVehicleTracking() {
    try {
        // In production, this would fetch from your API
        const response = await fetch('/api/fleet/status', {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('authToken')}`
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            updateTrackingDisplay(data);
        } else {
            // Fallback to demo data
            updateTrackingDisplay(getDemoTrackingData());
        }
    } catch (error) {
        console.log('Using demo data for tracking');
        updateTrackingDisplay(getDemoTrackingData());
    }
}

// Demo tracking data (fallback)
function getDemoTrackingData() {
    return {
        vehicles: [
            {
                id: 'CAB-001',
                driver: 'Ram Kumar',
                location: 'Sector 18, Noida',
                speed: 45,
                status: 'active',
                latitude: 28.5355,
                longitude: 77.3910
            },
            {
                id: 'CAB-002',
                driver: 'Shyam Singh',
                location: 'Cyber City, Gurgaon',
                speed: 32,
                status: 'active',
                latitude: 28.4595,
                longitude: 77.0266
            },
            {
                id: 'CAB-003',
                driver: 'Mohan Lal',
                location: 'Parking Area',
                speed: 0,
                status: 'offline',
                latitude: 28.6139,
                longitude: 77.2090
            }
        ]
    };
}

// Update tracking display with real data
function updateTrackingDisplay(data) {
    const vehicleMarkers = document.getElementById('vehicleMarkers');
    const vehicleList = document.getElementById('vehicleList');
    
    if (!vehicleMarkers || !vehicleList) return;
    
    // Clear loading states
    vehicleMarkers.innerHTML = '';
    vehicleList.innerHTML = '';
    
    // Populate vehicle markers and list
    data.vehicles.forEach((vehicle, index) => {
        // Create marker
        const marker = document.createElement('div');
        marker.className = `marker ${vehicle.status}`;
        marker.innerHTML = `
            <i class="fas fa-car"></i>
            <span>${vehicle.id}</span>
        `;
        marker.style.top = `${20 + (index * 30)}%`;
        marker.style.left = `${15 + (index * 25)}%`;
        vehicleMarkers.appendChild(marker);
        
        // Create vehicle item
        const vehicleItem = document.createElement('div');
        vehicleItem.className = `vehicle-item ${vehicle.status}`;
        vehicleItem.innerHTML = `
            <h4>${vehicle.id}</h4>
            <p>Driver: ${vehicle.driver}</p>
            <p>Location: ${vehicle.location}</p>
            <p>Speed: ${vehicle.speed} km/h</p>
            <span class="status ${vehicle.status === 'active' ? 'online' : 'offline'}">
                ${vehicle.status === 'active' ? 'Active' : 'Offline'}
            </span>
        `;
        vehicleList.appendChild(vehicleItem);
    });
}

function closeTrackingModal() {
    const modal = document.querySelector('.tracking-modal');
    if (modal) {
        modal.remove();
    }
}

// Weather Integration Function
function updateWeather() {
    const weatherConditions = [
        { temp: '28°C', condition: 'Sunny', icon: 'fas fa-sun' },
        { temp: '24°C', condition: 'Cloudy', icon: 'fas fa-cloud' },
        { temp: '22°C', condition: 'Rainy', icon: 'fas fa-cloud-rain' },
        { temp: '26°C', condition: 'Partly Cloudy', icon: 'fas fa-cloud-sun' },
        { temp: '30°C', condition: 'Hot', icon: 'fas fa-thermometer-full' }
    ];
    
    const randomWeather = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
    
    const tempElement = document.querySelector('.temp');
    const conditionElement = document.querySelector('.condition');
    const weatherIcon = document.querySelector('.weather-feature i');
    
    if (tempElement) tempElement.textContent = randomWeather.temp;
    if (conditionElement) conditionElement.textContent = randomWeather.condition;
    if (weatherIcon) weatherIcon.className = randomWeather.icon;
    
    // Show weather-based route recommendations
    let routeRecommendation = '';
    switch(randomWeather.condition) {
        case 'Rainy':
            routeRecommendation = 'मौसम बारिश का है। वैकल्पिक route suggest किया गया है। Travel time 15 मिनट बढ़ सकता है।';
            break;
        case 'Hot':
            routeRecommendation = 'आज गर्मी ज्यादा है। AC vehicles को प्राथमिकता दी गई है।';
            break;
        case 'Cloudy':
            routeRecommendation = 'मौसम अच्छा है। Normal routes का उपयोग करें।';
            break;
        default:
            routeRecommendation = 'मौसम अनुकूल है। सभी routes normal हैं।';
    }
    
    alert(`Weather Updated!\n\nCurrent Condition: ${randomWeather.condition}\nTemperature: ${randomWeather.temp}\n\nRoute Recommendation: ${routeRecommendation}`);
}

// Export functions for use in other modules
// window.FleetCabs = {
//     openBookingModal,
//     closeBookingModal,
//     openDemo,
//     simulateLiveTracking,
//     startLiveCamera,
//     closeCameraModal,
//     startLiveTracking,
//     closeTrackingModal,
//     currentSlide
// };

// Make updateWeather globally available
window.updateWeather = updateWeather;