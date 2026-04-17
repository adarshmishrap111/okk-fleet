// Master Admin Dashboard JavaScript
class MasterAdminDashboard {
    constructor() {
        this.systemData = this.loadSystemData();
        this.currentSection = 'overview';
        this.init();
    }

    init() {
        this.updateCurrentTime();
        this.loadOverviewData();
        this.loadRecentActivities();
        this.loadCompaniesData();
        this.loadUsersData();
        this.loadFleetData();
        this.loadBillingData();
        this.loadSystemLogs();
        this.setupEventListeners();
        
        // Update time every minute
        setInterval(() => this.updateCurrentTime(), 60000);
        
        // Refresh system data every 5 minutes
        setInterval(() => this.refreshSystemData(), 300000);
    }

    loadSystemData() {
        // In real implementation, this would come from backend API
        return {
            totalCompanies: 25,
            totalVehicles: 342,
            totalUsers: 5847,
            totalTrips: 28945,
            systemHealth: {
                server: { status: 'online', cpu: 45, memory: 62, disk: 38 },
                database: { status: 'online', connections: 234, responseTime: 12 },
                api: { status: 'online', requestsPerMin: 1245, successRate: 99.8 }
            },
            companies: [
                {
                    id: 1,
                    name: "Tech Solutions Pvt Ltd",
                    vehicles: 12,
                    employees: 245,
                    status: "active",
                    monthlyRevenue: 45000
                },
                {
                    id: 2,
                    name: "Global IT Services",
                    vehicles: 18,
                    employees: 378,
                    status: "active",
                    monthlyRevenue: 67500
                },
                {
                    id: 3,
                    name: "Innovation Corp",
                    vehicles: 8,
                    employees: 156,
                    status: "active",
                    monthlyRevenue: 28000
                }
            ],
            recentActivities: [
                {
                    type: "company_added",
                    message: "New company 'StartUp Inc' added to the system",
                    timestamp: "10 minutes ago",
                    icon: "fas fa-building"
                },
                {
                    type: "system_update",
                    message: "System updated to version 2.1.5",
                    timestamp: "2 hours ago",
                    icon: "fas fa-sync-alt"
                },
                {
                    type: "billing_generated",
                    message: "Monthly billing generated for all companies",
                    timestamp: "4 hours ago",
                    icon: "fas fa-credit-card"
                }
            ]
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

    loadOverviewData() {
        // Update global stats
        document.getElementById('totalCompanies').textContent = this.systemData.totalCompanies;
        document.getElementById('totalVehicles').textContent = this.systemData.totalVehicles;
        document.getElementById('totalUsers').textContent = this.systemData.totalUsers.toLocaleString();
        document.getElementById('totalTrips').textContent = this.systemData.totalTrips.toLocaleString();
        
        // Update fleet summary
        const activeVehicles = Math.floor(this.systemData.totalVehicles * 0.84);
        const idleVehicles = Math.floor(this.systemData.totalVehicles * 0.12);
        const maintenanceVehicles = this.systemData.totalVehicles - activeVehicles - idleVehicles;
        
        document.getElementById('activeVehicles').textContent = activeVehicles;
        document.getElementById('idleVehicles').textContent = idleVehicles;
        document.getElementById('maintenanceVehicles').textContent = maintenanceVehicles;
        document.getElementById('avgUtilization').textContent = '84%';
    }

    loadRecentActivities() {
        const activityList = document.getElementById('activityList');
        if (activityList) {
            activityList.innerHTML = this.systemData.recentActivities.map(activity => `
                <div class="activity-item">
                    <div class="activity-icon">
                        <i class="${activity.icon}"></i>
                    </div>
                    <div class="activity-info">
                        <h4>${activity.type.replace('_', ' ').toUpperCase()}</h4>
                        <p>${activity.message}</p>
                    </div>
                    <div class="activity-time">${activity.timestamp}</div>
                </div>
            `).join('');
        }
    }

    loadCompaniesData() {
        const companiesGrid = document.getElementById('companiesGrid');
        if (companiesGrid) {
            companiesGrid.innerHTML = this.systemData.companies.map(company => `
                <div class="company-card">
                    <div class="company-header">
                        <h3>${company.name}</h3>
                        <span class="company-status ${company.status}">${company.status.charAt(0).toUpperCase() + company.status.slice(1)}</span>
                    </div>
                    <div class="company-stats">
                        <div class="company-stat">
                            <h4>${company.vehicles}</h4>
                            <p>Vehicles</p>
                        </div>
                        <div class="company-stat">
                            <h4>${company.employees}</h4>
                            <p>Employees</p>
                        </div>
                        <div class="company-stat">
                            <h4>₹${company.monthlyRevenue.toLocaleString()}</h4>
                            <p>Monthly Revenue</p>
                        </div>
                        <div class="company-stat">
                            <h4>98%</h4>
                            <p>Satisfaction</p>
                        </div>
                    </div>
                    <div class="company-actions">
                        <button class="view-btn" onclick="viewCompany(${company.id})">View</button>
                        <button class="edit-btn" onclick="editCompany(${company.id})">Edit</button>
                        <button class="delete-btn" onclick="deleteCompany(${company.id})">Delete</button>
                    </div>
                </div>
            `).join('');
        }
    }

    loadUsersData() {
        const usersData = [
            {
                id: "U001",
                name: "Rahul Sharma",
                email: "rahul@techsolutions.com",
                role: "manager",
                company: "Tech Solutions Pvt Ltd",
                status: "active",
                lastLogin: "2 hours ago"
            },
            {
                id: "U002",
                name: "Ramesh Kumar",
                email: "ramesh.driver@techsolutions.com",
                role: "driver",
                company: "Tech Solutions Pvt Ltd",
                status: "active",
                lastLogin: "30 minutes ago"
            },
            {
                id: "U003",
                name: "Priya Sharma",
                email: "priya@techsolutions.com",
                role: "passenger",
                company: "Tech Solutions Pvt Ltd",
                status: "active",
                lastLogin: "15 minutes ago"
            },
            {
                id: "U004",
                name: "Amit Patel",
                email: "amit@globalit.com",
                role: "manager",
                company: "Global IT Services",
                status: "active",
                lastLogin: "1 hour ago"
            }
        ];

        const usersTableBody = document.getElementById('usersTableBody');
        if (usersTableBody) {
            usersTableBody.innerHTML = usersData.map(user => `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td><span class="status-badge ${user.role}">${user.role.charAt(0).toUpperCase() + user.role.slice(1)}</span></td>
                    <td>${user.company}</td>
                    <td><span class="status-badge ${user.status}">${user.status.charAt(0).toUpperCase() + user.status.slice(1)}</span></td>
                    <td>${user.lastLogin}</td>
                    <td>
                        <button onclick="viewUser('${user.id}')" style="background: #17a2b8; color: white; border: none; padding: 5px 10px; border-radius: 4px; margin-right: 5px;">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button onclick="editUser('${user.id}')" style="background: #ffc107; color: #333; border: none; padding: 5px 10px; border-radius: 4px; margin-right: 5px;">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="deleteUser('${user.id}')" style="background: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 4px;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `).join('');
        }

        // Populate company filter
        const companyFilter = document.getElementById('userCompanyFilter');
        if (companyFilter) {
            const companies = [...new Set(usersData.map(user => user.company))];
            companyFilter.innerHTML = `
                <option value="all">All Companies</option>
                ${companies.map(company => `<option value="${company}">${company}</option>`).join('')}
            `;
        }
    }

    loadFleetData() {
        // Generate fleet markers for the map
        const fleetMarkers = document.getElementById('fleetMarkers');
        if (fleetMarkers) {
            const markers = [];
            for (let i = 0; i < 15; i++) {
                const top = Math.random() * 80 + 10; // 10% to 90%
                const left = Math.random() * 80 + 10; // 10% to 90%
                markers.push(`
                    <div class="fleet-marker" style="top: ${top}%; left: ${left}%;">
                        <i class="fas fa-car" style="color: #FF8C00; font-size: 16px;"></i>
                    </div>
                `);
            }
            fleetMarkers.innerHTML = markers.join('');
        }
    }

    loadBillingData() {
        const billingData = [
            {
                id: "INV001",
                company: "Tech Solutions Pvt Ltd",
                period: "January 2024",
                amount: 45000,
                status: "paid",
                dueDate: "2024-01-31"
            },
            {
                id: "INV002",
                company: "Global IT Services",
                period: "January 2024",
                amount: 67500,
                status: "pending",
                dueDate: "2024-02-15"
            },
            {
                id: "INV003",
                company: "Innovation Corp",
                period: "January 2024",
                amount: 28000,
                status: "overdue",
                dueDate: "2024-02-10"
            }
        ];

        const billingTableBody = document.getElementById('billingTableBody');
        if (billingTableBody) {
            billingTableBody.innerHTML = billingData.map(bill => `
                <tr>
                    <td>${bill.id}</td>
                    <td>${bill.company}</td>
                    <td>${bill.period}</td>
                    <td>₹${bill.amount.toLocaleString()}</td>
                    <td><span class="status-badge ${bill.status}">${bill.status.charAt(0).toUpperCase() + bill.status.slice(1)}</span></td>
                    <td>${bill.dueDate}</td>
                    <td>
                        <button onclick="viewInvoice('${bill.id}')" style="background: #17a2b8; color: white; border: none; padding: 5px 10px; border-radius: 4px; margin-right: 5px;">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button onclick="downloadInvoice('${bill.id}')" style="background: #28a745; color: white; border: none; padding: 5px 10px; border-radius: 4px;">
                            <i class="fas fa-download"></i>
                        </button>
                    </td>
                </tr>
            `).join('');
        }
    }

    loadSystemLogs() {
        const logsData = [
            {
                level: "info",
                timestamp: "2024-01-15 10:30:45",
                message: "User login successful: rahul@techsolutions.com"
            },
            {
                level: "warning",
                timestamp: "2024-01-15 10:25:12",
                message: "High memory usage detected: 85% of available memory in use"
            },
            {
                level: "error",
                timestamp: "2024-01-15 10:20:33",
                message: "Failed to connect to external GPS service - retrying in 30 seconds"
            },
            {
                level: "info",
                timestamp: "2024-01-15 10:15:21",
                message: "System backup completed successfully"
            },
            {
                level: "debug",
                timestamp: "2024-01-15 10:10:09",
                message: "API request processed: GET /api/v1/companies - Response time: 89ms"
            }
        ];

        const logsTable = document.getElementById('logsTable');
        if (logsTable) {
            logsTable.innerHTML = logsData.map(log => `
                <div class="log-item">
                    <span class="log-level ${log.level}">${log.level.toUpperCase()}</span>
                    <span class="log-timestamp">${log.timestamp}</span>
                    <span class="log-message">${log.message}</span>
                </div>
            `).join('');
        }
    }

    setupEventListeners() {
        // User role filter
        const roleFilter = document.getElementById('userRoleFilter');
        if (roleFilter) {
            roleFilter.addEventListener('change', (e) => {
                this.filterUsers('role', e.target.value);
            });
        }

        // User company filter
        const companyFilter = document.getElementById('userCompanyFilter');
        if (companyFilter) {
            companyFilter.addEventListener('change', (e) => {
                this.filterUsers('company', e.target.value);
            });
        }

        // Analytics timeframe
        const analyticsTimeframe = document.getElementById('analyticsTimeframe');
        if (analyticsTimeframe) {
            analyticsTimeframe.addEventListener('change', (e) => {
                this.updateAnalytics(e.target.value);
            });
        }

        // Log filters
        const logLevel = document.getElementById('logLevel');
        if (logLevel) {
            logLevel.addEventListener('change', (e) => {
                this.filterLogs('level', e.target.value);
            });
        }

        const logDate = document.getElementById('logDate');
        if (logDate) {
            logDate.addEventListener('change', (e) => {
                this.filterLogs('date', e.target.value);
            });
        }
    }

    filterUsers(filterType, filterValue) {
        console.log(`Filtering users by ${filterType}: ${filterValue}`);
        // In real implementation, this would filter the users data
        this.loadUsersData(); // Reload with filtered data
    }

    updateAnalytics(timeframe) {
        console.log(`Updating analytics for timeframe: ${timeframe}`);
        // In real implementation, this would update the charts with new data
    }

    filterLogs(filterType, filterValue) {
        console.log(`Filtering logs by ${filterType}: ${filterValue}`);
        // In real implementation, this would filter the logs data
        this.loadSystemLogs(); // Reload with filtered data
    }

    refreshSystemData() {
        console.log('Refreshing system data...');
        // In real implementation, this would fetch fresh data from backend
        this.loadOverviewData();
        this.loadRecentActivities();
    }

    showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.admin-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show selected section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        // Update navigation
        document.querySelectorAll('.admin-nav a').forEach(link => {
            link.classList.remove('active');
        });
        
        document.querySelector(`[onclick="showSection('${sectionId}')"]`).classList.add('active');
        this.currentSection = sectionId;
    }
}

// Global Functions for Button Actions
function addCompany() {
    const companyName = prompt('Enter new company name:');
    if (companyName && companyName.trim()) {
        alert(`Company "${companyName}" added successfully! (In development)`);
        console.log('Adding company:', companyName);
        // In real implementation, this would send data to backend
    }
}

function viewCompany(companyId) {
    alert(`Viewing company details for ID: ${companyId} (In development)`);
    console.log('Viewing company:', companyId);
}

function editCompany(companyId) {
    alert(`Editing company ID: ${companyId} (In development)`);
    console.log('Editing company:', companyId);
}

function deleteCompany(companyId) {
    if (confirm('Are you sure you want to delete this company? This action cannot be undone.')) {
        alert(`Company ID: ${companyId} deleted successfully! (In development)`);
        console.log('Deleting company:', companyId);
    }
}

function viewUser(userId) {
    alert(`Viewing user details for ID: ${userId} (In development)`);
    console.log('Viewing user:', userId);
}

function editUser(userId) {
    alert(`Editing user ID: ${userId} (In development)`);
    console.log('Editing user:', userId);
}

function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        alert(`User ID: ${userId} deleted successfully! (In development)`);
        console.log('Deleting user:', userId);
    }
}

function refreshFleetData() {
    alert('Refreshing fleet data...');
    masterAdmin.loadFleetData();
}

function generateInvoices() {
    if (confirm('Generate invoices for all companies for this month?')) {
        alert('Invoices generated successfully! (In development)');
        console.log('Generating monthly invoices');
    }
}

function viewInvoice(invoiceId) {
    alert(`Viewing invoice: ${invoiceId} (In development)`);
    console.log('Viewing invoice:', invoiceId);
}

function downloadInvoice(invoiceId) {
    alert(`Downloading invoice: ${invoiceId} (In development)`);
    console.log('Downloading invoice:', invoiceId);
}

function saveSettings() {
    const settings = {
        systemName: document.getElementById('systemName').value,
        defaultCurrency: document.getElementById('defaultCurrency').value,
        systemTimezone: document.getElementById('systemTimezone').value,
        passwordPolicy: document.getElementById('passwordPolicy').value,
        sessionTimeout: document.getElementById('sessionTimeout').value,
        enableTwoFA: document.getElementById('enableTwoFA').checked,
        emailNotifications: document.getElementById('emailNotifications').checked,
        smsNotifications: document.getElementById('smsNotifications').checked,
        pushNotifications: document.getElementById('pushNotifications').checked
    };

    console.log('Saving settings:', settings);
    alert('Settings saved successfully!');
    // In real implementation, this would send settings to backend
}

function createBackup() {
    if (confirm('Create a full system backup? This may take several minutes.')) {
        alert('System backup initiated... (In development)');
        console.log('Creating system backup');
    }
}

function restoreBackup() {
    if (confirm('Restore from backup? This will overwrite current data. Are you sure?')) {
        alert('System restore initiated... (In development)');
        console.log('Restoring system backup');
    }
}

function refreshLogs() {
    alert('Refreshing system logs...');
    masterAdmin.loadSystemLogs();
}

function logout() {
    if (confirm('Are you sure you want to logout from Master Admin?')) {
        window.location.href = 'company-login.html';
    }
}

// Make showSection globally available
function showSection(sectionId) {
    masterAdmin.showSection(sectionId);
}

// Initialize master admin dashboard when page loads
let masterAdmin;
document.addEventListener('DOMContentLoaded', function() {
    masterAdmin = new MasterAdminDashboard();
    console.log('Master Admin Dashboard initialized successfully');
});

// Handle page visibility for performance optimization
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        console.log('Page hidden - Reducing update frequency');
    } else {
        console.log('Page visible - Resuming normal updates');
        masterAdmin.refreshSystemData();
    }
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