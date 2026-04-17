// Smart Features JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeSmartFeatures();
    initializeVoiceAssistant();
    initializeAI();
});

// Initialize all smart features
function initializeSmartFeatures() {
    console.log('🤖 Smart Features Initialized');
    
    // Add smart navigation
    addSmartNavigation();
    
    // Initialize real-time updates
    startRealTimeUpdates();
    
    // Setup AI recommendations engine
    setupAIEngine();
}

// AI-Powered Route Optimization
function openAIDemo(type) {
    switch(type) {
        case 'route':
            showRouteOptimization();
            break;
        case 'predict':
            showPredictiveAnalytics();
            break;
        default:
            showAIDemo();
    }
}

function showRouteOptimization() {
    const modal = createSmartModal('🗺️ AI Route Optimization', `
        <div class="route-demo">
            <div class="map-comparison">
                <div class="route-option best">
                    <h4>🤖 AI Recommended Route</h4>
                    <div class="route-stats">
                        <span class="stat">⏱️ 32 minutes</span>
                        <span class="stat">💰 ₹280</span>
                        <span class="stat">🌱 -2.1kg CO₂</span>
                    </div>
                    <div class="route-benefits">
                        <div class="benefit">✅ Avoids heavy traffic on Ring Road</div>
                        <div class="benefit">✅ Uses eco-friendly route</div>
                        <div class="benefit">✅ 15% faster than usual</div>
                    </div>
                </div>
                
                <div class="route-option alternative">
                    <h4>📍 Traditional Route</h4>
                    <div class="route-stats">
                        <span class="stat">⏱️ 47 minutes</span>
                        <span class="stat">💰 ₹330</span>
                        <span class="stat">🌱 +1.4kg CO₂</span>
                    </div>
                    <div class="route-drawbacks">
                        <div class="drawback">❌ Heavy traffic expected</div>
                        <div class="drawback">❌ Higher fuel consumption</div>
                        <div class="drawback">❌ More pollution</div>
                    </div>
                </div>
            </div>
            
            <div class="ai-reasoning">
                <h4>🧠 AI Analysis</h4>
                <p>Based on current traffic data, weather conditions, and historical patterns, 
                   the AI recommends Route A which saves 15 minutes and reduces carbon emissions by 70%.</p>
            </div>
            
            <button class="btn-ai" onclick="selectAIRoute()">
                <i class="fas fa-robot"></i> Select AI Route
            </button>
        </div>
    `);
    
    document.body.appendChild(modal);
}

function showPredictiveAnalytics() {
    const modal = createSmartModal('📊 Predictive Analytics Dashboard', `
        <div class="analytics-demo">
            <div class="prediction-cards">
                <div class="prediction-card">
                    <h4>📈 Demand Forecast</h4>
                    <div class="forecast-chart">
                        <div class="chart-placeholder">
                            <div class="bars">
                                <div class="bar" style="height: 60%">Mon</div>
                                <div class="bar" style="height: 80%">Tue</div>
                                <div class="bar" style="height: 95%">Wed</div>
                                <div class="bar current" style="height: 70%">Thu</div>
                                <div class="bar prediction" style="height: 85%">Fri</div>
                            </div>
                        </div>
                    </div>
                    <p>🔮 Tomorrow: 15% higher demand expected</p>
                </div>
                
                <div class="prediction-card">
                    <h4>🔧 Maintenance Alerts</h4>
                    <div class="maintenance-list">
                        <div class="maintenance-item urgent">
                            <i class="fas fa-exclamation-triangle"></i>
                            <span>DL-01-AB-1234: Service due in 2 days</span>
                        </div>
                        <div class="maintenance-item normal">
                            <i class="fas fa-wrench"></i>
                            <span>DL-01-CD-5678: Oil change in 1 week</span>
                        </div>
                    </div>
                </div>
                
                <div class="prediction-card">
                    <h4>💰 Cost Optimization</h4>
                    <div class="cost-savings">
                        <div class="saving-item">
                            <span class="amount">₹12,450</span>
                            <span class="desc">Fuel savings this month</span>
                        </div>
                        <div class="saving-item">
                            <span class="amount">₹8,200</span>
                            <span class="desc">Route optimization savings</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
}

// Voice Assistant Implementation
let voiceRecognition;
let isListening = false;

function initializeVoiceAssistant() {
    // Check if browser supports Web Speech API
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        voiceRecognition = new SpeechRecognition();
        
        voiceRecognition.continuous = false;
        voiceRecognition.interimResults = false;
        voiceRecognition.lang = 'hi-IN'; // Hindi language
        
        voiceRecognition.onresult = handleVoiceCommand;
        voiceRecognition.onerror = handleVoiceError;
        voiceRecognition.onend = stopListening;
        
        console.log('🎤 Voice Assistant Ready');
    } else {
        console.log('❌ Voice recognition not supported');
    }
}

function startVoiceAssistant() {
    if (!voiceRecognition) {
        showVoiceDemo();
        return;
    }
    
    if (isListening) {
        stopVoiceAssistant();
        return;
    }
    
    isListening = true;
    voiceRecognition.start();
    
    // Show listening interface
    showListeningInterface();
}

function stopVoiceAssistant() {
    if (voiceRecognition && isListening) {
        voiceRecognition.stop();
    }
    isListening = false;
    hideListeningInterface();
}

function handleVoiceCommand(event) {
    const command = event.results[0][0].transcript.toLowerCase();
    console.log('🎤 Voice Command:', command);
    
    // Process Hindi commands
    if (command.includes('booking') || command.includes('बुक')) {
        processBookingCommand(command);
    } else if (command.includes('track') || command.includes('ट्रैक')) {
        processTrackingCommand(command);
    } else if (command.includes('help') || command.includes('मदद')) {
        showVoiceHelp();
    } else {
        showVoiceResponse(`आपका command समझ नहीं आया। कृपया फिर से कोशिश करें।`);
    }
}

function handleVoiceError(event) {
    console.error('Voice Recognition Error:', event.error);
    showVoiceResponse('Voice recognition में error हुई है। कृपया फिर से कोशिश करें।');
}

function showVoiceDemo() {
    const modal = createSmartModal('🎤 Voice Assistant Demo', `
        <div class="voice-assistant-demo">
            <div class="voice-avatar">
                <div class="avatar-circle">
                    <i class="fas fa-microphone"></i>
                </div>
                <div class="voice-waves">
                    <div class="wave"></div>
                    <div class="wave"></div>
                    <div class="wave"></div>
                </div>
            </div>
            
            <h3>Meet "Sai" - Your Voice Assistant</h3>
            <p>Hindi में बात करें और अपनी transportation needs को voice से manage करें।</p>
            
            <div class="voice-commands">
                <h4>Available Commands:</h4>
                <div class="command-list">
                    <div class="command">"Sai, कल सुबह 9 बजे booking करना है"</div>
                    <div class="command">"मेरी आज की trips दिखाओ"</div>
                    <div class="command">"Vehicle कहाँ है track करो"</div>
                    <div class="command">"मुझे help चाहिए"</div>
                </div>
            </div>
            
            <div class="demo-note">
                <i class="fas fa-info-circle"></i>
                <p>Voice recognition requires microphone permission and works best in quiet environments.</p>
            </div>
            
            ${voiceRecognition ? 
                '<button class="btn-ai" onclick="startVoiceAssistant()"><i class="fas fa-microphone"></i> Start Voice Assistant</button>' :
                '<button class="btn-ai disabled">Voice Recognition Not Supported</button>'
            }
        </div>
    `);
    
    document.body.appendChild(modal);
}

// Emergency/Safety Features
function demoEmergency() {
    const modal = createSmartModal('🚨 Emergency Alert Demo', `
        <div class="emergency-demo">
            <div class="alert-animation">
                <div class="emergency-icon">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
            </div>
            
            <h3>Emergency Alert Triggered!</h3>
            <p>Demo mode में following actions होंगे:</p>
            
            <div class="emergency-actions">
                <div class="action-item">
                    <i class="fas fa-phone"></i>
                    <span>Police (100) को automatic call</span>
                    <div class="status">Ready to call</div>
                </div>
                <div class="action-item">
                    <i class="fas fa-users"></i>
                    <span>Emergency contacts को SMS</span>
                    <div class="status">Message prepared</div>
                </div>
                <div class="action-item">
                    <i class="fas fa-building"></i>
                    <span>Company security को alert</span>
                    <div class="status">Alert queued</div>
                </div>
                <div class="action-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>Live location sharing</span>
                    <div class="status">GPS coordinates ready</div>
                </div>
            </div>
            
            <div class="demo-warning">
                <i class="fas fa-shield-alt"></i>
                <p><strong>यह केवल demo है।</strong> Real emergency में actual alerts भेजे जाएंगे।</p>
            </div>
            
            <button class="btn-premium" onclick="closeModal()">
                Demo Complete
            </button>
        </div>
    `);
    
    document.body.appendChild(modal);
}

// Carbon Footprint Calculator
function openCarbonCalculator() {
    const modal = createSmartModal('🌱 Carbon Footprint Calculator', `
        <div class="carbon-calculator">
            <div class="calculator-form">
                <h4>Calculate Your Environmental Impact</h4>
                
                <div class="form-group">
                    <label>Distance (km)</label>
                    <input type="number" id="distance" value="25" onchange="calculateCarbon()">
                </div>
                
                <div class="form-group">
                    <label>Vehicle Type</label>
                    <select id="vehicleType" onchange="calculateCarbon()">
                        <option value="sedan">Sedan</option>
                        <option value="suv">SUV</option>
                        <option value="bus">Mini Bus</option>
                        <option value="electric">Electric Vehicle</option>
                    </select>
                </div>
                
                <div class="carbon-results">
                    <div class="result-card">
                        <h4>CO₂ Emissions</h4>
                        <div class="emission-amount">
                            <span id="carbonAmount">3.2</span>
                            <small>kg CO₂</small>
                        </div>
                    </div>
                    
                    <div class="result-card">
                        <h4>Tree Equivalent</h4>
                        <div class="tree-amount">
                            <i class="fas fa-tree"></i>
                            <span id="treeEquivalent">0.15</span>
                            <small>trees needed</small>
                        </div>
                    </div>
                    
                    <div class="result-card eco-friendly">
                        <h4>🌱 Eco Alternative</h4>
                        <p>Switch to electric: <strong>90% less emissions</strong></p>
                        <div class="savings">Save <span>2.9 kg CO₂</span></div>
                    </div>
                </div>
                
                <div class="eco-tips">
                    <h4>💡 Eco Tips</h4>
                    <ul>
                        <li>Share rides to reduce individual carbon footprint</li>
                        <li>Choose electric vehicles when available</li>
                        <li>Plan combined trips to minimize travel</li>
                    </ul>
                </div>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
    calculateCarbon(); // Initial calculation
}

function calculateCarbon() {
    const distance = document.getElementById('distance')?.value || 25;
    const vehicleType = document.getElementById('vehicleType')?.value || 'sedan';
    
    // Carbon emission factors (kg CO₂ per km)
    const emissionFactors = {
        sedan: 0.12,
        suv: 0.18,
        bus: 0.08, // Per passenger
        electric: 0.02
    };
    
    const carbonAmount = distance * emissionFactors[vehicleType];
    const treeEquivalent = carbonAmount / 21.77; // 1 tree absorbs ~21.77 kg CO₂ per year
    
    if (document.getElementById('carbonAmount')) {
        document.getElementById('carbonAmount').textContent = carbonAmount.toFixed(1);
        document.getElementById('treeEquivalent').textContent = treeEquivalent.toFixed(2);
    }
}

// Utility Functions
function createSmartModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content smart-modal">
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
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.remove();
    }
}

// Real-time Updates
function startRealTimeUpdates() {
    // Simulate real-time data updates
    setInterval(updateLiveData, 5000);
}

function updateLiveData() {
    // Update stats with simulated real-time data
    updateStats();
    updateVehiclePositions();
}

function updateStats() {
    // Simulate changing statistics
    const stats = document.querySelectorAll('.smart-stat h3');
    stats.forEach(stat => {
        if (stat.textContent.includes('%')) {
            const currentValue = parseInt(stat.textContent);
            const newValue = Math.max(90, Math.min(99, currentValue + Math.floor(Math.random() * 3) - 1));
            stat.textContent = newValue + '%';
        }
    });
}

function updateVehiclePositions() {
    // Simulate vehicle movement on map
    console.log('🚗 Vehicle positions updated');
}

// AI Engine Setup
function setupAIEngine() {
    console.log('🤖 AI Engine initialized');
    
    // Start AI recommendations
    generateAIRecommendations();
}

function generateAIRecommendations() {
    // Generate smart recommendations based on user behavior
    const recommendations = [
        "Route optimization can save 20% fuel",
        "Switch to electric vehicle for 90% emission reduction",
        "Car pooling available for your regular route",
        "Weather alert: Heavy rain expected, plan extra time"
    ];
    
    // Show recommendations (could be implemented as notifications)
    console.log('🎯 AI Recommendations:', recommendations);
}

// Smart Navigation
function addSmartNavigation() {
    // Add smart navigation features
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Export functions for global access
window.SmartFeatures = {
    openAIDemo,
    startVoiceAssistant,
    demoEmergency,
    openCarbonCalculator,
    closeModal
};