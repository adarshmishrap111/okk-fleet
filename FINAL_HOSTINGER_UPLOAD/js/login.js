// Login System JavaScript
class LoginSystem {
    constructor() {
        this.initializeTabs();
        this.initializeForms();
    }

    initializeTabs() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const tabName = btn.getAttribute('onclick').match(/'([^']+)'/)[1];
                this.showTab(tabName);
            });
        });
    }

    showTab(tabName) {
        // Hide all tabs
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // Show selected tab
        document.getElementById(`${tabName}-tab`).classList.add('active');
        event.target.classList.add('active');
    }

    initializeForms() {
        // Manager Login Form
        document.getElementById('managerLoginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleManagerLogin();
        });

        // Driver Login Form
        document.getElementById('driverLoginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleDriverLogin();
        });

        // Passenger Login Form
        document.getElementById('passengerLoginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handlePassengerLogin();
        });

        // Master Admin Login Form
        document.getElementById('adminLoginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleAdminLogin();
        });
    }

    async handleManagerLogin() {
        const companyId = document.getElementById('companyId').value;
        const email = document.getElementById('managerEmail').value;
        const password = document.getElementById('managerPassword').value;

        // Show loading
        const btn = document.querySelector('#managerLoginForm .login-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
        btn.disabled = true;

        try {
            // Demo credentials check
            if (companyId === 'TECH001' && email === 'manager@techsolutions.com' && password === 'manager123') {
                // Store session data
                sessionStorage.setItem('userType', 'manager');
                sessionStorage.setItem('companyId', companyId);
                sessionStorage.setItem('userEmail', email);
                sessionStorage.setItem('loginTime', new Date().toISOString());

                // Redirect to company dashboard
                window.location.href = 'company-dashboard.html';
            } else {
                throw new Error('Invalid credentials');
            }
        } catch (error) {
            alert('Login failed: ' + error.message);
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    }

    async handleDriverLogin() {
        const driverCode = document.getElementById('driverCode').value;
        const password = document.getElementById('driverPassword').value;

        const btn = document.querySelector('#driverLoginForm .login-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
        btn.disabled = true;

        try {
            if (driverCode === 'DR001' && password === 'driver123') {
                sessionStorage.setItem('userType', 'driver');
                sessionStorage.setItem('driverCode', driverCode);
                sessionStorage.setItem('loginTime', new Date().toISOString());

                window.location.href = 'driver-dashboard.html';
            } else {
                throw new Error('Invalid credentials');
            }
        } catch (error) {
            alert('Login failed: ' + error.message);
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    }

    async handlePassengerLogin() {
        const employeeId = document.getElementById('employeeId').value;
        const email = document.getElementById('passengerEmail').value;
        const password = document.getElementById('passengerPassword').value;

        const btn = document.querySelector('#passengerLoginForm .login-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
        btn.disabled = true;

        try {
            if (employeeId === 'EMP001' && email === 'john@techsolutions.com' && password === 'pass123') {
                sessionStorage.setItem('userType', 'passenger');
                sessionStorage.setItem('employeeId', employeeId);
                sessionStorage.setItem('userEmail', email);
                sessionStorage.setItem('loginTime', new Date().toISOString());

                window.location.href = 'passenger-dashboard.html';
            } else {
                throw new Error('Invalid credentials');
            }
        } catch (error) {
            alert('Login failed: ' + error.message);
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    }

    async handleAdminLogin() {
        const username = document.getElementById('adminUsername').value;
        const password = document.getElementById('adminPassword').value;
        const securityCode = document.getElementById('securityCode').value;

        const btn = document.querySelector('#adminLoginForm .login-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
        btn.disabled = true;

        try {
            if (username === 'superadmin' && password === 'admin123' && securityCode === 'FLEET2024') {
                sessionStorage.setItem('userType', 'masterAdmin');
                sessionStorage.setItem('adminUsername', username);
                sessionStorage.setItem('loginTime', new Date().toISOString());

                window.location.href = 'dashboards/master-admin.html';
            } else {
                throw new Error('Invalid admin credentials or security code');
            }
        } catch (error) {
            alert('Admin login failed: ' + error.message);
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    }
}

// Global functions for tab switching
function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(`${tabName}-tab`).classList.add('active');
    event.target.classList.add('active');
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    new LoginSystem();
});